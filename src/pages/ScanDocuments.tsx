import { useState, useRef, useCallback } from 'react';
import { Camera, Upload, FileCheck, AlertTriangle, Loader2, CheckCircle2, X, ScanSearch, ArrowRight, ArrowLeft, Edit3, Plus, ImageIcon, Shield } from 'lucide-react';
import { createWorker } from 'tesseract.js';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Layout from '@/components/layout/Layout';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { generateRefCode } from '@/lib/refCode';

const GOOGLE_REVIEW_URL = 'https://g.page/r/CRRznuNUg5gaEAE/review';

interface DocSlot {
  key: string;
  label: string;
  required: boolean;
  file: File | null;
  preview: string | null;
  ocrText: string | null;
  ocrLoading: boolean;
}

let extraDocCounter = 0;

async function computeSHA256(base64: string): Promise<string> {
  const raw = atob(base64);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function extractCNP(text: string): string {
  const match = text.match(/\b[1-8]\d{12}\b/);
  return match ? match[0] : '';
}

function extractPlateNumber(text: string): string {
  const match = text.match(/\b([A-Z]{1,2})\s*(\d{2,3})\s*([A-Z]{3})\b/i);
  return match ? `${match[1].toUpperCase()} ${match[2]} ${match[3].toUpperCase()}` : '';
}

function extractVIN(text: string): string {
  const match = text.match(/\b[A-HJ-NPR-Z0-9]{17}\b/i);
  return match ? match[0].toUpperCase() : '';
}

function extractName(text: string): string {
  const patterns = [
    /(?:Prenume|Nume|Name|NUMELE|PRENUMELE)[:\s]+([A-ZĂÂÎȘȚ][a-zăâîșț]+(?:[\s-]+[A-ZĂÂÎȘȚ][a-zăâîșț]+)*)/i,
    /(?:NUME\s*SI\s*PRENUME|NUMELE\s*SI\s*PRENUMELE)[:\s]+([A-ZĂÂÎȘȚ][a-zăâîșț]+(?:[\s-]+[A-ZĂÂÎȘȚ][a-zăâîșț]+)*)/i,
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m) return m[1].trim();
  }
  return '';
}

type Step = 'scan' | 'verify' | 'done';

const DEFAULT_DOCS: DocSlot[] = [
  { key: 'buletin', label: 'Buletin / Carte de Identitate', required: true, file: null, preview: null, ocrText: null, ocrLoading: false },
  { key: 'talon', label: 'Talon de Înmatriculare', required: true, file: null, preview: null, ocrText: null, ocrLoading: false },
  { key: 'permis', label: 'Permis de Conducere (opțional)', required: false, file: null, preview: null, ocrText: null, ocrLoading: false },
  { key: 'contract', label: 'Contract Vânzare-Cumpărare (opțional)', required: false, file: null, preview: null, ocrText: null, ocrLoading: false },
];

export default function ScanDocuments() {
  const { toast } = useToast();
  const [step, setStep] = useState<Step>('scan');

  const [phone, setPhone] = useState('');
  const [docs, setDocs] = useState<DocSlot[]>(() => DEFAULT_DOCS.map(d => ({ ...d })));
  const fileRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Step 2 – editable verified fields
  const [verifiedName, setVerifiedName] = useState('');
  const [verifiedCNP, setVerifiedCNP] = useState('');
  const [verifiedPlate, setVerifiedPlate] = useState('');
  const [verifiedVIN, setVerifiedVIN] = useState('');
  const [confirmOwner, setConfirmOwner] = useState(false);
  const [ownerConfirmedScan, setOwnerConfirmedScan] = useState(false);
  const [confirmTerms, setConfirmTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState('');
  const [showConsentAlert, setShowConsentAlert] = useState(false);

  const isOcrRunning = docs.some(d => d.ocrLoading);
  const uploadedDocs = docs.filter(d => d.file && d.preview);

  const runOCR = useCallback(async (imageData: string, docKey: string, index: number) => {
    setDocs(prev => prev.map((d, i) => i === index ? { ...d, ocrLoading: true } : d));
    try {
      const worker = await createWorker('ron');
      const { data: { text } } = await worker.recognize(imageData);
      await worker.terminate();

      setDocs(prev => prev.map((d, i) => i === index ? { ...d, ocrText: text, ocrLoading: false } : d));

      // Append-only: fill empty fields, don't overwrite
      const cnp = extractCNP(text);
      const nm = extractName(text);
      const plate = extractPlateNumber(text);
      const vin = extractVIN(text);

      if (cnp) setVerifiedCNP(prev => prev || cnp);
      if (nm) setVerifiedName(prev => prev || nm);
      if (plate) setVerifiedPlate(prev => prev || plate);
      if (vin) setVerifiedVIN(prev => prev || vin);

      toast({ title: 'OCR finalizat', description: `Datele din „${docs[index]?.label || docKey}" au fost procesate.` });
    } catch {
      setDocs(prev => prev.map((d, i) => i === index ? { ...d, ocrLoading: false } : d));
      toast({ title: 'OCR nereușit', description: 'Nu am putut extrage datele. Le poți completa manual.', variant: 'destructive' });
    }
  }, [toast, docs]);

  const handleFileChange = (index: number, file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setDocs(prev => prev.map((d, i) =>
        i === index ? { ...d, file, preview: dataUrl, ocrText: null } : d
      ));
      // Run OCR on all documents (not just buletin/talon) to extract any available data
      runOCR(dataUrl, docs[index].key, index);
    };
    reader.readAsDataURL(file);
  };

  const removeFile = (index: number) => {
    setDocs(prev => prev.map((d, i) =>
      i === index ? { ...d, file: null, preview: null, ocrText: null, ocrLoading: false } : d
    ));
  };

  const addExtraDocSlot = () => {
    extraDocCounter++;
    const newSlot: DocSlot = {
      key: `extra-${extraDocCounter}`,
      label: `Document suplimentar #${extraDocCounter}`,
      required: false,
      file: null,
      preview: null,
      ocrText: null,
      ocrLoading: false,
    };
    setDocs(prev => [...prev, newSlot]);
  };

  const allRequiredUploaded = docs.every(d => !d.required || d.file);
  const canProceed = phone.trim().length >= 9 && allRequiredUploaded && !isOcrRunning;
  const canSubmit = verifiedName.trim().length >= 2 && confirmOwner && confirmTerms && !submitting;

  const goToVerify = () => {
    if (!canProceed) return;
    setStep('verify');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    // Hard consent gate
    if (!confirmOwner || !confirmTerms) {
      setShowConsentAlert(true);
      toast({
        title: 'Eroare',
        description: 'Trebuie să confirmați calitatea de proprietar pentru a trimite documentele.',
        variant: 'destructive',
      });
      return;
    }
    if (!canSubmit) return;
    setSubmitting(true);

    try {
      const code = generateRefCode();
      const attachments: { filename: string; content: string }[] = [];
      const hashes: string[] = [];

      for (const doc of docs) {
        if (doc.file && doc.preview) {
          const base64 = doc.preview.split(',')[1];
          attachments.push({
            filename: `${doc.key}.${doc.file.name.split('.').pop()}`,
            content: base64,
          });
          hashes.push(await computeSHA256(base64));
        }
      }

      const { error } = await supabase.functions.invoke('send-lead', {
        body: {
          type: 'rca-foto',
          name: verifiedName.trim(),
          phone: phone.trim(),
          message: `Documente scanate (${docs.filter(d => d.file).length} fișiere)`,
          refCode: code,
          attachments,
          cnp: verifiedCNP.trim() || null,
          vin: verifiedVIN.trim() || null,
          plateNumber: verifiedPlate.trim() || null,
          fileHash: hashes.join(','),
        },
      });

      if (error) throw error;

      setRefCode(code);
      setStep('done');
      toast({ title: 'Trimis cu succes!', description: `Date trimise către ambele adrese de email! Cod: ${code}` });

      // WhatsApp – direct navigation for primary number
      const waMsg = encodeURIComponent(
        `Bună ziua, am trimis documentele prin site-ul asigurator.ro (Token: ${code}). Aștept oferta pentru mașina ${verifiedPlate.trim() || 'N/A'}.`
      );
      window.location.href = `https://wa.me/40744900850?text=${waMsg}`;

      // Auto-redirect to Google Review after 5s
      setTimeout(() => {
        window.open(GOOGLE_REVIEW_URL, '_blank');
      }, 5000);
    } catch {
      toast({ title: 'Eroare', description: 'Nu am putut trimite documentele. Încercați din nou.', variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  const secondWhatsAppUrl = `https://wa.me/40755365650?text=${encodeURIComponent(
    `Bună ziua, am trimis documentele prin site-ul asigurator.ro (Token: ${refCode}). Aștept oferta pentru mașina ${verifiedPlate.trim() || 'N/A'}.`
  )}`;

  // ─── STEP 3: Done ───
  if (step === 'done') {
    return (
      <Layout>
        <div className="min-h-[70vh] flex items-center justify-center px-4">
          <Card className="max-w-md w-full border-border">
            <CardContent className="p-8 text-center">
              <CheckCircle2 className="h-16 w-16 text-success mx-auto mb-4" />
              <h2 className="text-2xl font-heading font-bold text-foreground mb-2">Documentele au fost trimise!</h2>
              <p className="text-muted-foreground mb-4">
                Codul tău de referință: <strong className="text-accent">{refCode}</strong>
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                Vei fi contactat în cel mai scurt timp cu oferta personalizată.
              </p>

              {/* Second WhatsApp button */}
              <a
                href={secondWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 mb-4 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold rounded-lg shadow-md transition-all"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Trimite și pe al doilea număr (0755 365 650)
              </a>

              <p className="text-xs text-muted-foreground animate-pulse">
                Se deschide pagina de recenzie Google...
              </p>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  // ─── STEP 2: Verificare date editabile ───
  if (step === 'verify') {
    return (
      <Layout>
        <section className="section-padding bg-background">
          <div className="container-wide max-w-2xl px-4 sm:px-6">
            {/* Step indicator */}
            <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
              <span className="text-accent font-semibold">Pasul 1: Scanare</span>
              <ArrowRight className="h-4 w-4" />
              <span className="text-foreground font-bold">Pasul 2: Verificare</span>
            </div>

            <div className="text-left mb-8">
              <h1 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-2 flex items-center gap-2">
                <Edit3 className="h-6 w-6 text-accent" />
                Verifică și Confirmă Datele
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base">
                Datele au fost extrase automat din documentele scanate. Verifică-le și corectează dacă e necesar.
              </p>
            </div>

            {/* Editable extracted fields */}
            <Card className="border-accent/30 bg-accent/5 mb-6">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-heading flex items-center gap-2">
                  <ScanSearch className="h-5 w-5 text-accent" />
                  Date extrase & editabile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="vName" className="text-sm font-medium">Nume complet *</Label>
                  <Input id="vName" value={verifiedName} onChange={e => setVerifiedName(e.target.value)} placeholder="Ex: Ion Popescu" maxLength={100} className="h-12 text-base" />
                  {!verifiedName && <p className="text-xs text-warning mt-1">Completează manual dacă OCR nu a detectat numele.</p>}
                </div>
                <div>
                  <Label htmlFor="vCNP" className="text-sm font-medium">CNP (Cod Numeric Personal)</Label>
                  <Input id="vCNP" value={verifiedCNP} onChange={e => setVerifiedCNP(e.target.value)} placeholder="1234567890123" maxLength={13} className="h-12 text-base font-mono tracking-wider" />
                </div>
                <div>
                  <Label htmlFor="vPlate" className="text-sm font-medium">Număr de Înmatriculare</Label>
                  <Input id="vPlate" value={verifiedPlate} onChange={e => setVerifiedPlate(e.target.value)} placeholder="B 123 ABC" maxLength={12} className="h-12 text-base font-mono tracking-wider uppercase" />
                </div>
                <div>
                  <Label htmlFor="vVIN" className="text-sm font-medium">Serie Șasiu (VIN)</Label>
                  <Input id="vVIN" value={verifiedVIN} onChange={e => setVerifiedVIN(e.target.value)} placeholder="WVWZZZ3CZWE123456" maxLength={17} className="h-12 text-base font-mono tracking-wider uppercase" />
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Telefon</Label>
                  <p className="text-base text-foreground font-medium">{phone}</p>
                </div>
              </CardContent>
            </Card>

            {/* Uploaded docs thumbnail gallery */}
            <Card className="border-border mb-6">
              <CardContent className="p-4">
                <p className="text-sm font-semibold text-foreground mb-3">Documente atașate ({uploadedDocs.length}):</p>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {uploadedDocs.map(d => (
                    <div key={d.key} className="relative group">
                      <img
                        src={d.preview!}
                        alt={d.label}
                        className="w-full aspect-[3/4] object-cover rounded-lg border border-border"
                      />
                      <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                        <p className="text-xs text-white text-center px-1 font-medium">{d.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Double consent */}
            <Card className="border-warning/50 bg-warning/5 mb-6">
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0" />
                  <p className="font-heading font-semibold text-foreground">Confirmare Obligatorie</p>
                </div>

                <div className="flex items-start gap-3">
                  <Checkbox id="confirmTerms" checked={confirmTerms} onCheckedChange={(v) => { setConfirmTerms(v === true); setShowConsentAlert(false); }} className="mt-0.5 h-5 w-5" />
                  <Label htmlFor="confirmTerms" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                    Confirm că am citit și accept <a href="/termeni" target="_blank" className="text-accent underline">Termenii și Condițiile</a>.
                  </Label>
                </div>

                <div className="flex items-start gap-3">
                  <Checkbox id="confirmOwner" checked={confirmOwner} onCheckedChange={(v) => { setConfirmOwner(v === true); setShowConsentAlert(false); }} className="mt-0.5 h-5 w-5" />
                  <Label htmlFor="confirmOwner" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                    Confirm că sunt proprietarul vehiculului {verifiedPlate.trim() ? <strong className="text-foreground">{verifiedPlate.trim()}</strong> : ''} și datele scanate sunt corecte.
                  </Label>
                </div>

                {showConsentAlert && (
                  <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-3 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-destructive flex-shrink-0" />
                    <p className="text-sm text-destructive font-medium">Trebuie să confirmați calitatea de proprietar pentru a continua.</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Action buttons */}
            <div className="flex gap-3">
              <Button variant="outline" className="h-14 px-6" onClick={() => { setStep('scan'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Înapoi
              </Button>
              <Button
                className="flex-1 gradient-accent shadow-elevated text-lg h-14"
                disabled={submitting}
                onClick={() => {
                  if (!canSubmit) {
                    setShowConsentAlert(true);
                    return;
                  }
                  handleSubmit();
                }}
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                    Se trimit datele...
                  </>
                ) : (
                  <>
                    <FileCheck className="h-5 w-5 mr-2" />
                    Trimite Datele (Email + WhatsApp)
                  </>
                )}
              </Button>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  // ─── STEP 1: Scanare documente ───
  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="container-wide max-w-2xl px-4 sm:px-6">
          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
            <span className="text-foreground font-bold">Pasul 1: Scanare</span>
            <ArrowRight className="h-4 w-4" />
            <span>Pasul 2: Verificare</span>
          </div>

          <div className="text-left mb-8">
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-2">
              Scanează Documentele
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Fotografiază sau încarcă documentele. Datele vor fi extrase automat prin OCR românesc.
            </p>
          </div>

          {/* Phone */}
          <Card className="border-border mb-6">
            <CardContent className="p-4 sm:p-6">
              <Label htmlFor="phone" className="text-sm font-medium">Telefon *</Label>
              <Input id="phone" value={phone} onChange={e => setPhone(e.target.value)} placeholder="07XX XXX XXX" maxLength={20} className="h-12 text-base" />
            </CardContent>
          </Card>

          {/* Owner confirmation checkbox - mandatory before scanning */}
          <Card className="border-warning/50 bg-warning/5 mb-6">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="owner-confirm-scan"
                  checked={ownerConfirmedScan}
                  onCheckedChange={(checked) => setOwnerConfirmedScan(checked === true)}
                  className="mt-0.5 h-5 w-5"
                />
                <label htmlFor="owner-confirm-scan" className="text-sm text-foreground leading-relaxed cursor-pointer">
                  <strong>Confirm că sunt proprietarul autovehiculului</strong> și datele din documentele pe care le voi scana sunt corecte și îmi aparțin.
                </label>
              </div>
              {!ownerConfirmedScan && (
                <p className="text-xs text-muted-foreground mt-2 ml-8">
                  ⚠️ Trebuie să bifezi această confirmare pentru a putea scana documentele.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Transilvania Broker Partner */}
          <div className="mb-4">
            <div className="flex items-center justify-center gap-3 px-5 py-3 rounded-xl bg-accent/10 border-2 border-accent/30">
              <Shield className="h-6 w-6 text-accent flex-shrink-0" />
              <span className="text-sm font-heading font-bold text-foreground">Partener autorizat Transilvania Broker</span>
            </div>
          </div>

          {/* Trust & Security badges */}
          <div className="mb-6">
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-muted/50 border border-border">
                <Shield className="h-4 w-4 text-accent" />
                <span>Date criptate SSL</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-muted/50 border border-border">
                <Shield className="h-4 w-4 text-accent" />
                <span>Autorizat ASF</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-muted/50 border border-border">
                <Shield className="h-4 w-4 text-accent" />
                <span>Conform ANPC</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-muted/50 border border-border">
                <Shield className="h-4 w-4 text-accent" />
                <span>GDPR Compliant</span>
              </div>
            </div>
          </div>

          {/* Document slots */}
          <div className={`space-y-4 mb-4 transition-opacity ${!ownerConfirmedScan ? 'opacity-40 pointer-events-none' : ''}`}>
            {docs.map((doc, index) => (
              <Card key={doc.key} className="border-border">
                <CardHeader className="pb-2 px-4 sm:px-6">
                  <CardTitle className="text-base font-heading flex items-center gap-2">
                    <FileCheck className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-left">{doc.label}</span>
                    {doc.required && <span className="text-destructive text-sm">*</span>}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pb-4 px-4 sm:px-6">
                  {doc.preview ? (
                    <div className="space-y-3">
                      <img src={doc.preview} alt={doc.label} className="w-full max-h-52 object-contain rounded-lg border border-border bg-muted/30" />

                      {doc.ocrLoading && (
                        <div className="flex items-center gap-2 text-sm text-accent animate-pulse p-2 bg-accent/10 rounded-lg">
                          <ScanSearch className="h-4 w-4 animate-spin" />
                          Se extrag datele automat (OCR Românesc)...
                        </div>
                      )}

                      {doc.ocrText && !doc.ocrLoading && (
                        <div className="bg-success/10 border border-success/30 rounded-lg p-2">
                          <p className="text-xs font-semibold text-success flex items-center gap-1">
                            <CheckCircle2 className="h-3.5 w-3.5" /> OCR finalizat — datele vor fi pre-completate la Pasul 2
                          </p>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          className="flex-1 h-12 text-sm"
                          onClick={() => {
                            removeFile(index);
                            setTimeout(() => fileRefs.current[index]?.click(), 100);
                          }}
                        >
                          <Camera className="h-4 w-4 mr-2" />
                          Înlocuiește
                        </Button>
                        <Button variant="destructive" className="h-12 px-4" onClick={() => removeFile(index)}>
                          <X className="h-4 w-4 mr-1" />
                          Șterge
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        className="hidden"
                        ref={el => { fileRefs.current[index] = el; }}
                        onChange={e => handleFileChange(index, e.target.files?.[0] || null)}
                      />
                      <Button variant="outline" className="flex-1 h-14 text-sm sm:text-base" onClick={() => fileRefs.current[index]?.click()}>
                        <Camera className="h-5 w-5 mr-2" />
                        Fotografiază
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 h-14 text-sm sm:text-base"
                        onClick={() => {
                          const input = document.createElement('input');
                          input.type = 'file';
                          input.accept = 'image/*';
                          input.onchange = (e) => handleFileChange(index, (e.target as HTMLInputElement).files?.[0] || null);
                          input.click();
                        }}
                      >
                        <Upload className="h-5 w-5 mr-2" />
                        Încarcă
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Add extra document button */}
          <Button
            variant="outline"
            className="w-full h-12 mb-6 border-dashed border-2 text-muted-foreground hover:text-foreground"
            onClick={addExtraDocSlot}
            disabled={!ownerConfirmedScan}
          >
            <Plus className="h-5 w-5 mr-2" />
            Scanează încă un document
          </Button>

          {/* Thumbnail gallery of uploaded docs */}
          {uploadedDocs.length > 0 && (
            <Card className="border-border mb-6">
              <CardContent className="p-4">
                <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <ImageIcon className="h-4 w-4 text-accent" />
                  Documente încărcate ({uploadedDocs.length})
                </p>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {uploadedDocs.map(d => (
                    <div key={d.key} className="relative flex-shrink-0 w-20 h-24">
                      <img
                        src={d.preview!}
                        alt={d.label}
                        className="w-full h-full object-cover rounded-lg border border-border"
                      />
                      {d.ocrLoading && (
                        <div className="absolute inset-0 bg-background/70 rounded-lg flex items-center justify-center">
                          <Loader2 className="h-5 w-5 animate-spin text-accent" />
                        </div>
                      )}
                      {d.ocrText && !d.ocrLoading && (
                        <div className="absolute top-1 right-1">
                          <CheckCircle2 className="h-4 w-4 text-success bg-background rounded-full" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Proceed to verify */}
          <Button
            className="w-full gradient-accent shadow-elevated text-lg py-7 h-auto"
            disabled={!canProceed}
            onClick={goToVerify}
          >
            {isOcrRunning ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin mr-2" />
                Se procesează OCR...
              </>
            ) : (
              <>
                <ArrowRight className="h-5 w-5 mr-2" />
                Verifică Datele Extrase
              </>
            )}
          </Button>
        </div>
      </section>
    </Layout>
  );
}
