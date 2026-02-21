import { useState, useRef, useCallback } from 'react';
import { Camera, Upload, FileCheck, AlertTriangle, Loader2, CheckCircle2, X, ScanSearch, ArrowRight, ArrowLeft, Edit3 } from 'lucide-react';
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

export default function ScanDocuments() {
  const { toast } = useToast();
  const [step, setStep] = useState<Step>('scan');

  // Step 1 – contact + docs
  const [phone, setPhone] = useState('');
  const [docs, setDocs] = useState<DocSlot[]>([
    { key: 'buletin', label: 'Buletin / Carte de Identitate', required: true, file: null, preview: null, ocrText: null, ocrLoading: false },
    { key: 'talon', label: 'Talon de Înmatriculare', required: true, file: null, preview: null, ocrText: null, ocrLoading: false },
    { key: 'permis', label: 'Permis de Conducere (opțional)', required: false, file: null, preview: null, ocrText: null, ocrLoading: false },
    { key: 'contract', label: 'Contract Vânzare-Cumpărare (opțional)', required: false, file: null, preview: null, ocrText: null, ocrLoading: false },
  ]);
  const fileRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Step 2 – editable verified fields
  const [verifiedName, setVerifiedName] = useState('');
  const [verifiedCNP, setVerifiedCNP] = useState('');
  const [verifiedPlate, setVerifiedPlate] = useState('');
  const [verifiedVIN, setVerifiedVIN] = useState('');
  const [confirmOwner, setConfirmOwner] = useState(false);
  const [confirmTerms, setConfirmTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState('');

  const isOcrRunning = docs.some(d => d.ocrLoading);

  const runOCR = useCallback(async (imageData: string, docKey: string, index: number) => {
    setDocs(prev => prev.map((d, i) => i === index ? { ...d, ocrLoading: true } : d));
    try {
      const worker = await createWorker('ron');
      const { data: { text } } = await worker.recognize(imageData);
      await worker.terminate();

      setDocs(prev => prev.map((d, i) => i === index ? { ...d, ocrText: text, ocrLoading: false } : d));

      // Pre-fill verified fields from OCR
      if (docKey === 'buletin') {
        const cnp = extractCNP(text);
        const nm = extractName(text);
        if (cnp) setVerifiedCNP(prev => prev || cnp);
        if (nm) setVerifiedName(prev => prev || nm);
      } else if (docKey === 'talon') {
        const plate = extractPlateNumber(text);
        const vin = extractVIN(text);
        if (plate) setVerifiedPlate(prev => prev || plate);
        if (vin) setVerifiedVIN(prev => prev || vin);
      }

      toast({ title: 'OCR finalizat', description: `Datele din ${docKey === 'buletin' ? 'buletin' : 'talon'} au fost procesate.` });
    } catch {
      setDocs(prev => prev.map((d, i) => i === index ? { ...d, ocrLoading: false } : d));
      toast({ title: 'OCR nereușit', description: 'Nu am putut extrage datele. Le poți completa manual.', variant: 'destructive' });
    }
  }, [toast]);

  const handleFileChange = (index: number, file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setDocs(prev => prev.map((d, i) =>
        i === index ? { ...d, file, preview: dataUrl, ocrText: null } : d
      ));
      const docKey = docs[index].key;
      if (docKey === 'buletin' || docKey === 'talon') {
        runOCR(dataUrl, docKey, index);
      }
    };
    reader.readAsDataURL(file);
  };

  const removeFile = (index: number) => {
    setDocs(prev => prev.map((d, i) =>
      i === index ? { ...d, file: null, preview: null, ocrText: null, ocrLoading: false } : d
    ));
  };

  const allRequiredUploaded = docs.every(d => !d.required || d.file);
  const canProceed = phone.trim().length >= 9 && allRequiredUploaded && !isOcrRunning;
  const canSubmit = verifiedName.trim().length >= 2 && confirmOwner && confirmTerms && !submitting;

  const goToVerify = () => {
    if (!canProceed) return;
    // If name not extracted, leave blank for manual input
    setStep('verify');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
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
      toast({ title: 'Trimis cu succes!', description: `Codul tău: ${code}` });

      // WhatsApp notification
      const waMsg = encodeURIComponent(
        `Bună ziua, am trimis documentele prin site-ul asigurator.ro (Token: ${code}). Aștept oferta pentru mașina ${verifiedPlate.trim() || 'N/A'}.`
      );
      window.open(`https://wa.me/40744900850?text=${waMsg}`, '_blank');

      // Auto-redirect to Google Review after 3s
      setTimeout(() => {
        window.open(GOOGLE_REVIEW_URL, '_blank');
      }, 3000);
    } catch {
      toast({ title: 'Eroare', description: 'Nu am putut trimite documentele. Încercați din nou.', variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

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
                  <Input
                    id="vName"
                    value={verifiedName}
                    onChange={e => setVerifiedName(e.target.value)}
                    placeholder="Ex: Ion Popescu"
                    maxLength={100}
                    className="h-12 text-base"
                  />
                  {!verifiedName && <p className="text-xs text-warning mt-1">Completează manual dacă OCR nu a detectat numele.</p>}
                </div>
                <div>
                  <Label htmlFor="vCNP" className="text-sm font-medium">CNP (Cod Numeric Personal)</Label>
                  <Input
                    id="vCNP"
                    value={verifiedCNP}
                    onChange={e => setVerifiedCNP(e.target.value)}
                    placeholder="1234567890123"
                    maxLength={13}
                    className="h-12 text-base font-mono tracking-wider"
                  />
                </div>
                <div>
                  <Label htmlFor="vPlate" className="text-sm font-medium">Număr de Înmatriculare</Label>
                  <Input
                    id="vPlate"
                    value={verifiedPlate}
                    onChange={e => setVerifiedPlate(e.target.value)}
                    placeholder="B 123 ABC"
                    maxLength={12}
                    className="h-12 text-base font-mono tracking-wider uppercase"
                  />
                </div>
                <div>
                  <Label htmlFor="vVIN" className="text-sm font-medium">Serie Șasiu (VIN)</Label>
                  <Input
                    id="vVIN"
                    value={verifiedVIN}
                    onChange={e => setVerifiedVIN(e.target.value)}
                    placeholder="WVWZZZ3CZWE123456"
                    maxLength={17}
                    className="h-12 text-base font-mono tracking-wider uppercase"
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Telefon</Label>
                  <p className="text-base text-foreground font-medium">{phone}</p>
                </div>
              </CardContent>
            </Card>

            {/* Uploaded docs summary */}
            <Card className="border-border mb-6">
              <CardContent className="p-4">
                <p className="text-sm font-semibold text-foreground mb-2">Documente atașate:</p>
                <div className="space-y-1">
                  {docs.filter(d => d.file).map(d => (
                    <div key={d.key} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0" />
                      {d.label}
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
                  <Checkbox
                    id="confirmTerms"
                    checked={confirmTerms}
                    onCheckedChange={(v) => setConfirmTerms(v === true)}
                    className="mt-0.5 h-5 w-5"
                  />
                  <Label htmlFor="confirmTerms" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                    Confirm că am citit și accept <a href="/termeni" target="_blank" className="text-accent underline">Termenii și Condițiile</a>.
                  </Label>
                </div>

                <div className="flex items-start gap-3">
                  <Checkbox
                    id="confirmOwner"
                    checked={confirmOwner}
                    onCheckedChange={(v) => setConfirmOwner(v === true)}
                    className="mt-0.5 h-5 w-5"
                  />
                  <Label htmlFor="confirmOwner" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                    Declar pe propria răspundere că sunt proprietarul vehiculului sau am acordul acestuia.
                  </Label>
                </div>
              </CardContent>
            </Card>

            {/* Action buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="h-14 px-6"
                onClick={() => { setStep('scan'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Înapoi
              </Button>
              <Button
                className="flex-1 gradient-accent shadow-elevated text-lg h-14"
                disabled={!canSubmit}
                onClick={handleSubmit}
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                    Se trimit datele...
                  </>
                ) : (
                  <>
                    <FileCheck className="h-5 w-5 mr-2" />
                    Trimite Datele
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

          {/* Document slots */}
          <div className="space-y-4 mb-6">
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
                        <Button
                          variant="destructive"
                          className="h-12 px-4"
                          onClick={() => removeFile(index)}
                        >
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
                      <Button
                        variant="outline"
                        className="flex-1 h-14 text-sm sm:text-base"
                        onClick={() => fileRefs.current[index]?.click()}
                      >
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
