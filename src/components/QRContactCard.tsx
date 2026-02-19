import { QRCodeSVG } from 'qrcode.react';
import { Phone, UserPlus } from 'lucide-react';

const vCardData = `BEGIN:VCARD
VERSION:3.0
N:;Claudiu;;;
FN:Claudiu - Alpha Insurance
TEL;TYPE=CELL:+40755365650
ORG:Alpha Insurance
URL:https://alphainsurancero.lovable.app
END:VCARD`;

export default function QRContactCard() {
  return (
    <section className="py-12 bg-card border-y border-border">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="text-center md:text-left max-w-md">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent mb-4">
              <UserPlus className="h-4 w-4" />
              <span className="text-sm font-medium">Salvează contactul instant</span>
            </div>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
              Scanează & Salvează
            </h3>
            <p className="text-muted-foreground mb-4">
              Scanează codul QR pentru a salva automat numărul lui <strong className="text-foreground">Claudiu</strong> în agenda telefonului tău.
            </p>
            <a
              href="tel:+40755365650"
              className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-medium transition-colors"
            >
              <Phone className="h-4 w-4" />
              0755 365 650
            </a>
          </div>
          <div className="bg-background p-4 rounded-2xl border border-border shadow-card">
            <QRCodeSVG
              value={vCardData}
              size={180}
              bgColor="transparent"
              fgColor="hsl(var(--foreground))"
              level="M"
              includeMargin={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
