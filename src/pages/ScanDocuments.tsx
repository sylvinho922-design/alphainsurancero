import { useState, useRef } from 'react';
import { Camera, Upload, FileCheck, AlertTriangle, Loader2, CheckCircle2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Layout from '@/components/layout/Layout';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { generateRefCode } from '@/lib/refCode';

interface DocSlot {
  key: string;
  label: string;
  required: boolean;
  file: File | null;
  preview: string | null;
}

export default function ScanDocuments() {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [refCode, setRefCode] = useState('');

  const [docs, setDocs] = useState<DocSlot[]>([
    { key: 'buletin', label: 'Buletin / Carte de Identitate', required: true, file: null, preview: null },
    { key: 'talon', label: 'Talon de Înmatriculare', required: true, file: null, preview: null },
    { key: 'permis', label: 'Permis de Conducere (opțional)', required: false, file: null, preview: null },
  ]);

  const fileRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleFileChange = (index: number, file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setDocs(prev => prev.map((d, i) =>
        i === index ? { ...d, file, preview: e.target?.result as string } : d
      ));
    };
    reader.readAsDataURL(file);
  };

  const removeFile = (index: number) => {
    setDocs(prev => prev.map((d, i) =>
      i === index ? { ...d, file: null, preview: null } : d
    ));
  };

  const allRequiredUploaded = docs.every(d => !d.required || d.file);
  const canSubmit = name.trim().length >= 2 && phone.trim().length >= 9 && allRequiredUploaded && confirmed && !submitting;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);

    try {
      const code = generateRefCode();
      
      // Compress and convert images to base64 for sending via edge function
      const attachments: { filename: string; content: string }[] = [];
      for (const doc of docs) {
        if (doc.file && doc.preview) {
          const base64 = doc.preview.split(',')[1];
          attachments.push({
            filename: `${doc.key}.${doc.file.name.split('.').pop()}`,
            content: base64,
          });
        }
      }

      const { error } = await supabase.functions.invoke('send-lead', {
        body: {
          type: 'rca-foto',
          name: name.trim(),
          phone: phone.trim(),
          message: `Documente scanate din pagina client (${docs.filter(d => d.file).length} fișiere)`,
          refCode: code,
          attachments,
        },
      });

      if (error) throw error;

      setRefCode(code);
      setSubmitted(true);
      toast({ title: 'Trimis cu succes!', description: `Codul tău de referință: ${code}` });

      // Open WhatsApp
      const waMsg = encodeURIComponent(
        `Bună! Am trimis documentele prin site. Cod referință: ${code}. Nume: ${name.trim()}`
      );
      window.open(`https://wa.me/40755365650?text=${waMsg}`, '_blank');
    } catch {
      toast({ title: 'Eroare', description: 'Nu am putut trimite documentele. Te rugăm să încerci din nou.', variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <Layout>
        <div className="min-h-[70vh] flex items-center justify-center">
          <Card className="max-w-md w-full border-border">
            <CardContent className="p-8 text-center">
              <CheckCircle2 className="h-16 w-16 text-success mx-auto mb-4" />
              <h2 className="text-2xl font-heading font-bold text-foreground mb-2">Documentele au fost trimise!</h2>
              <p className="text-muted-foreground mb-4">
                Codul tău de referință: <strong className="text-accent">{refCode}</strong>
              </p>
              <p className="text-sm text-muted-foreground">
                Vei fi contactat în cel mai scurt timp cu oferta personalizată.
              </p>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="container-wide max-w-2xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
              Scanează Documentele
            </h1>
            <p className="text-muted-foreground">
              Fotografiază sau încarcă documentele necesare pentru oferta RCA.
            </p>
          </div>

          {/* Contact info */}
          <Card className="border-border mb-6">
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="name">Nume complet *</Label>
                <Input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="Ex: Ion Popescu" maxLength={100} />
              </div>
              <div>
                <Label htmlFor="phone">Telefon *</Label>
                <Input id="phone" value={phone} onChange={e => setPhone(e.target.value)} placeholder="07XX XXX XXX" maxLength={20} />
              </div>
            </CardContent>
          </Card>

          {/* Document slots */}
          <div className="space-y-4 mb-6">
            {docs.map((doc, index) => (
              <Card key={doc.key} className="border-border">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-heading flex items-center gap-2">
                    <FileCheck className="h-5 w-5 text-accent" />
                    {doc.label}
                    {doc.required && <span className="text-destructive text-sm">*</span>}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pb-4">
                  {doc.preview ? (
                    <div className="relative">
                      <img src={doc.preview} alt={doc.label} className="w-full max-h-48 object-contain rounded-lg border border-border" />
                      <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-8 w-8"
                        onClick={() => removeFile(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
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
                        className="flex-1"
                        onClick={() => fileRefs.current[index]?.click()}
                      >
                        <Camera className="h-4 w-4 mr-2" />
                        Fotografiază
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => {
                          const input = document.createElement('input');
                          input.type = 'file';
                          input.accept = 'image/*';
                          input.onchange = (e) => handleFileChange(index, (e.target as HTMLInputElement).files?.[0] || null);
                          input.click();
                        }}
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Încarcă
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Verification checkbox */}
          <Card className="border-warning/50 bg-warning/5 mb-6">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-warning mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-heading font-semibold text-foreground mb-3">Verificare Finală</p>
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="confirm"
                      checked={confirmed}
                      onCheckedChange={(v) => setConfirmed(v === true)}
                    />
                    <Label htmlFor="confirm" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                      Confirm că datele introduse sunt corecte și sunt proprietarul vehiculului sau am acordul acestuia pentru solicitarea ofertei.
                    </Label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <Button
            className="w-full gradient-accent shadow-elevated text-lg py-6"
            disabled={!canSubmit}
            onClick={handleSubmit}
          >
            {submitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin mr-2" />
                Se trimit documentele...
              </>
            ) : (
              <>
                <FileCheck className="h-5 w-5 mr-2" />
                Trimite Documentele
              </>
            )}
          </Button>
        </div>
      </section>
    </Layout>
  );
}
