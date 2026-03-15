import { useState, useRef, useCallback } from 'react';
import { ScanLine, FileText, CreditCard, CheckCircle2, Camera, Send, Shield, Loader2, FileSignature, X, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import Layout from '@/components/layout/Layout';
import { Checkbox } from '@/components/ui/checkbox';
import { supabase } from '@/integrations/supabase/client';
import { generateRefCode } from '@/lib/refCode';

const WHATSAPP_BASE = "https://wa.me/40755365650";

type ScanStep = 'upload' | 'scanning' | 'done';

interface DocState {
  file: File | null;
  preview: string | null;
  step: ScanStep;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('Nu am putut converti imaginea în Base64.'));
        return;
      }
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(reader.error ?? new Error('FileReader error'));
    reader.readAsDataURL(blob);
  });
}

function approxBase64Bytes(base64: string): number {
  // bytes ≈ (len * 3/4) - padding
  const padding = base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0;
  return Math.max(0, Math.floor((base64.length * 3) / 4) - padding);
}

function compressImage(file: File, maxWidth = 1200, quality = 0.7): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = async () => {
      try {
        const canvas = document.createElement('canvas');
        const ratio = Math.min(maxWidth / img.width, 1);
        canvas.width = Math.max(1, Math.round(img.width * ratio));
        canvas.height = Math.max(1, Math.round(img.height * ratio));

        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas not supported');

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        canvas.toBlob(
          async (blob) => {
            try {
              if (!blob) throw new Error('Nu am putut genera fișierul JPEG.');
              const base64 = await blobToBase64(blob);

              // Guardrail: prevenim atașamente corupte/„goale” (ex. ~1KB)
              const bytes = approxBase64Bytes(base64);
              if (bytes < 20 * 1024) {
                throw new Error('Imaginea procesată este prea mică (probabil coruptă). Te rugăm refă fotografia.');
              }

              resolve(base64);
            } catch (e) {
              reject(e);
            }
          },
          'image/jpeg',
          quality,
        );
      } catch (e) {
        reject(e);
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    };

    img.onerror = (e) => {
      URL.revokeObjectURL(objectUrl);
      reject(e);
    };

    img.src = objectUrl;
  });
}

function ScannerCard({
  label,
  icon: Icon,
  doc,
  onCapture,
  onRemove,
}: {
  label: string;
  icon: typeof FileText;
  doc: DocState;
  onCapture: (file: File) => void;
  onRemove?: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onCapture(file);
    if (e.target) e.target.value = '';
  };

  return (
    <Card className="border-border overflow-hidden">
      <CardContent className="p-0">
        {doc.preview ? (
          <div className="relative w-full aspect-[4/3] bg-muted overflow-hidden">
            <img src={doc.preview} alt={label} className="w-full h-full object-cover" />
            {doc.step === 'scanning' && (
              <div className="absolute inset-0 bg-primary/10">
                <div className="absolute left-0 right-0 h-1 bg-accent shadow-glow animate-laser-scan" />
              </div>
            )}
            {doc.step === 'done' && (
              <div className="absolute inset-0 flex items-center justify-center bg-primary/30 backdrop-blur-sm">
                <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full shadow-card">
                  <CheckCircle2 className="h-5 w-5 text-success" />
                  <span className="text-sm font-medium text-foreground">Scanat cu succes</span>
                </div>
              </div>
            )}
            {/* Action buttons overlay */}
            {doc.step === 'done' && (
              <div className="absolute bottom-2 left-2 right-2 flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-card/90 backdrop-blur-sm hover:bg-card text-xs h-9"
                  onClick={() => inputRef.current?.click()}
                >
                  <RefreshCw className="h-3.5 w-3.5 mr-1" />
                  Înlocuiește
                </Button>
                {onRemove && (
                  <Button
                    variant="destructive"
                    size="sm"
                    className="h-9 px-3"
                    onClick={onRemove}
                  >
                    <X className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="w-full aspect-[4/3] flex flex-col items-center justify-center gap-3 bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
          >
            <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center">
              <Icon className="h-8 w-8 text-accent" />
            </div>
            <div className="text-center px-4">
              <p className="font-heading font-semibold text-foreground text-sm">{label}</p>
              <p className="text-xs text-muted-foreground mt-1 flex items-center justify-center gap-1">
                <Camera className="h-3.5 w-3.5" />
                Apasă pentru a fotografia
              </p>
            </div>
          </button>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleChange}
        />
      </CardContent>
    </Card>
  );
}

export default function OfertareRapida() {
  const [talon, setTalon] = useState<DocState>({ file: null, preview: null, step: 'upload' });
  const [buletin, setBuletin] = useState<DocState>({ file: null, preview: null, step: 'upload' });
  const [contract, setContract] = useState<DocState>({ file: null, preview: null, step: 'upload' });
  const [showForm, setShowForm] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [ownerConfirmed, setOwnerConfirmed] = useState(false);
  const [refCode] = useState(() => generateRefCode());

  const runScan = useCallback((file: File, setter: typeof setTalon) => {
    const preview = URL.createObjectURL(file);
    setter({ file, preview, step: 'scanning' });
    setTimeout(() => {
      setter(prev => ({ ...prev, step: 'done' }));
    }, 3000);
  }, []);

  const handleTalon = (file: File) => runScan(file, setTalon);
  const handleBuletin = (file: File) => runScan(file, setBuletin);
  const handleContract = (file: File) => runScan(file, setContract);

  const resetDoc = (setter: typeof setTalon) => {
    setter({ file: null, preview: null, step: 'upload' });
  };

  const bothDone = talon.step === 'done' && buletin.step === 'done';

  const handleExtract = () => {
    setExtracting(true);
    setTimeout(() => {
      setExtracting(false);
      setShowForm(true);
    }, 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // GDPR is validation only; do not let it interfere with file collection.
    if (!gdprAccepted) {
      setSubmitError('Te rugăm să bifezi acordul pentru prelucrarea datelor înainte de trimitere.');
      return;
    }

    if (!talon.file || !buletin.file) {
      setSubmitError('Te rugăm să fotografiezi atât talonul, cât și buletinul înainte de trimitere.');
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      // Convert images to base64 for email attachments (Resend expects raw base64, without data URL prefix)
      const compressionPromises = [
        compressImage(talon.file),
        compressImage(buletin.file),
      ];
      if (contract.file) {
        compressionPromises.push(compressImage(contract.file));
      }
      const compressedImages = await Promise.all(compressionPromises);
      const [talonB64, buletinB64] = compressedImages;
      const contractB64 = compressedImages[2] || null;

      const attachments = [
        { filename: `talon-${refCode}.jpg`, content: talonB64 },
        { filename: `buletin-${refCode}.jpg`, content: buletinB64 },
      ];
      if (contractB64) {
        attachments.push({ filename: `contract-vc-${refCode}.jpg`, content: contractB64 });
      }

      // Send via backend function (email with attachments)
      const { data, error } = await supabase.functions.invoke('send-lead', {
        body: {
          type: 'rca-foto',
          refCode,
          name,
          phone,
          attachments,
        },
      });

      if (error) throw error;

      const ok = typeof data === 'object' && data !== null && 'success' in data ? (data as any).success === true : true;
      if (!ok) {
        const msg = typeof data === 'object' && data !== null && 'error' in data ? String((data as any).error) : 'Trimiterea a eșuat.';
        throw new Error(msg);
      }

      setSubmitted(true);

      // Open WhatsApp with matching reference code
      const msg = encodeURIComponent(
        `Salut! Tocmai am trimis documentele scanate pentru oferta RCA.\n\nCod referință: ${refCode}\nNume: ${name}\nTelefon: ${phone}`,
      );
      window.open(`${WHATSAPP_BASE}?text=${msg}`, '_blank');
    } catch (err) {
      if (import.meta.env.DEV) console.error('Submit error:', err);
      const msg = err instanceof Error ? err.message : 'A apărut o eroare necunoscută.';
      setSubmitError(`Trimiterea nu a reușit: ${msg}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="section-padding bg-background min-h-[80vh]">
        <div className="container-narrow">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent mb-4">
              <ScanLine className="h-4 w-4" />
              <span className="text-sm font-medium">Scanare Instant</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
              Calculează RCA prin Foto
            </h1>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Fă o poză talonului și buletinului, iar noi verificăm tarifele la 15 asigurători parteneri.
            </p>
          </div>

          {/* Owner confirmation checkbox - mandatory before scanning */}
          <Card className="border-warning/50 bg-warning/5 max-w-2xl mx-auto mb-6">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="owner-confirm"
                  checked={ownerConfirmed}
                  onCheckedChange={(checked) => setOwnerConfirmed(checked === true)}
                  className="mt-0.5 h-5 w-5"
                />
                <label htmlFor="owner-confirm" className="text-sm text-foreground leading-relaxed cursor-pointer">
                  <strong>Confirm că sunt proprietarul autovehiculului</strong> și datele din documentele pe care le voi scana sunt corecte și îmi aparțin.
                </label>
              </div>
              {!ownerConfirmed && (
                <p className="text-xs text-muted-foreground mt-2 ml-8">
                  ⚠️ Trebuie să bifezi această confirmare pentru a putea scana documentele.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Transilvania Broker Partner */}
          <div className="max-w-2xl mx-auto mb-4">
            <div className="flex items-center justify-center gap-3 px-5 py-3 rounded-xl bg-accent/10 border-2 border-accent/30">
              <Shield className="h-6 w-6 text-accent flex-shrink-0" />
              <span className="text-sm font-heading font-bold text-foreground">Partener autorizat Transilvania Broker</span>
            </div>
          </div>

          {/* Trust & Security badges */}
          <div className="max-w-2xl mx-auto mb-6">
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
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

          {/* Scanner Cards - disabled until owner confirmed */}
          <div className={`grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-4 transition-opacity ${!ownerConfirmed ? 'opacity-40 pointer-events-none' : ''}`}>
            <div>
              <p className="text-sm font-heading font-semibold text-foreground mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs font-bold">1</span>
                Fă poză Talon
              </p>
              <ScannerCard label="Certificat de Înmatriculare" icon={FileText} doc={talon} onCapture={handleTalon} onRemove={() => resetDoc(setTalon)} />
            </div>
            <div>
              <p className="text-sm font-heading font-semibold text-foreground mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs font-bold">2</span>
                Fă poză Buletin
              </p>
              <ScannerCard label="Carte de Identitate" icon={CreditCard} doc={buletin} onCapture={handleBuletin} onRemove={() => resetDoc(setBuletin)} />
            </div>
          </div>

          {/* Optional Contract slot */}
          <div className={`max-w-md mx-auto mb-8 transition-opacity ${!ownerConfirmed ? 'opacity-40 pointer-events-none' : ''}`}>
            <p className="text-sm font-heading font-semibold text-foreground mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs font-bold">3</span>
              Contract Vânzare-Cumpărare
              <span className="text-xs font-normal text-muted-foreground">(opțional)</span>
            </p>
            <ScannerCard label="Contract Vânzare-Cumpărare" icon={FileSignature} doc={contract} onCapture={handleContract} onRemove={() => resetDoc(setContract)} />
          </div>

          {/* Extract button */}
          {bothDone && !showForm && !extracting && (
            <div className="text-center animate-fade-in">
              <Button onClick={handleExtract} size="lg" className="gradient-accent shadow-elevated px-8">
                <ScanLine className="mr-2 h-5 w-5" />
                Trimite documentele
              </Button>
            </div>
          )}

          {/* Extracting state */}
          {extracting && (
            <div className="text-center animate-fade-in">
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-accent/10 rounded-full">
                <Loader2 className="h-5 w-5 text-accent animate-spin" />
                <span className="text-foreground font-medium">
                  Date extrase cu succes! Verificăm tarifele la 15 asigurători parteneri...
                </span>
              </div>
            </div>
          )}

          {/* Contact form */}
          {showForm && !submitted && (
            <div className="max-w-md mx-auto animate-fade-in">
              <Card className="border-accent/30 shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle2 className="h-5 w-5 text-success" />
                    <p className="font-heading font-semibold text-foreground">
                      Date extrase cu succes!
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Completează numele și telefonul, iar oferta ajunge pe WhatsApp în 15 minute.
                  </p>
                  <p className="text-xs text-muted-foreground mb-6">
                    Cod referință: <span className="font-bold text-accent">{refCode}</span>
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="text-sm font-medium text-foreground mb-1 block">
                        Nume complet
                      </label>
                      <Input
                        id="name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="ex: Andrei Popescu"
                        required
                        maxLength={100}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="text-sm font-medium text-foreground mb-1 block">
                        Telefon
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        placeholder="07XX XXX XXX"
                        required
                        maxLength={20}
                      />
                    </div>
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="gdpr-consent-rca"
                        checked={gdprAccepted}
                        onCheckedChange={(checked) => setGdprAccepted(checked === true)}
                        className="mt-0.5"
                      />
                      <label htmlFor="gdpr-consent-rca" className="text-xs text-muted-foreground leading-relaxed cursor-pointer">
                        Sunt de acord cu prelucrarea datelor mele personale conform{' '}
                        <Link to="/confidentialitate" className="text-accent hover:underline font-medium">
                          Politicii de Confidențialitate
                        </Link>.
                      </label>
                    </div>

                    {submitError && (
                      <p className="text-sm text-destructive">{submitError}</p>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      disabled={submitting || !gdprAccepted}
                      className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-elevated animate-pulse-glow-whatsapp"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Se trimite...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-5 w-5" />
                          Primește Oferta pe WhatsApp
                        </>
                      )}
                    </Button>
                  </form>
                  <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
                    <Shield className="h-3.5 w-3.5" />
                    Datele tale sunt în siguranță și nu sunt partajate cu terți.
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Success state */}
          {submitted && (
            <div className="max-w-md mx-auto text-center animate-fade-in">
              <Card className="border-success/30 shadow-card">
                <CardContent className="p-8">
                  <CheckCircle2 className="h-12 w-12 text-success mx-auto mb-4" />
                  <h3 className="text-xl font-heading font-bold text-foreground mb-2">
                    Cererea a fost trimisă cu succes!
                  </h3>
                  <p className="text-muted-foreground mb-2">
                    Codul tău de referință: <span className="font-bold text-accent">{refCode}</span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Te contactăm pe WhatsApp cu oferta în maxim 15 minute.
                  </p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
