import { Link } from 'react-router-dom';
import { Shield, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const footerLinks = {
  servicii: [
    { name: 'Asigurare RCA', href: '/servicii#rca' },
    { name: 'Asigurare CASCO', href: '/servicii#casco' },
    { name: 'Dosare de Daună', href: '/servicii#dosare-dauna' },
    { name: 'Închirieri Auto', href: '/servicii#inchirieri-auto' },
    { name: 'Asistență Rutieră', href: '/servicii#asistenta' },
  ],
  companie: [
    { name: 'Despre Noi', href: '/despre' },
    { name: 'Blog', href: '/blog' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ],
  legal: [
    { name: 'Politica de Confidențialitate', href: '/confidentialitate' },
    { name: 'Termeni și Condiții', href: '/termeni' },
    { name: 'Politica Cookie-uri', href: '/cookies' },
  ],
};

export default function Footer() {
  return (
    <footer className="gradient-hero text-primary-foreground">
      <div className="container-wide section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary-foreground/10 backdrop-blur">
                <Shield className="h-7 w-7 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-heading font-bold">ALPHA INSURANCE</span>
                <span className="text-xs text-primary-foreground/70">SRL</span>
              </div>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed mb-6">
              Partenerul tău de încredere pentru asigurări auto din 2021. 
              Oferim soluții complete pentru protecția vehiculului tău.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Servicii</h3>
            <ul className="space-y-3">
              {footerLinks.servicii.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Companie</h3>
            <ul className="space-y-3">
              {footerLinks.companie.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-4">
              <li>
              <a 
                  href="tel:+40755365650"
                  className="flex items-start gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  <Phone className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <span>+40 755 365 650</span>
                </a>
              </li>
              <li>
                <a 
                  href="mailto:officeautototalplus@gmail.com"
                  className="flex items-start gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  <Mail className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <span>officeautototalplus@gmail.com</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://www.google.com/maps/dir/?api=1&destination=Strada+Radu+Rosetti+4+Onesti+Romania"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <span>Strada Radu Rosetti, Nr. 4, Onești, Jud. Bacău, România</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* GDPR & Security Notice */}
        <div className="mt-12 pt-6 border-t border-primary-foreground/10">
          <div className="flex items-center justify-center gap-2 text-sm text-primary-foreground/70 mb-6">
            <span>🔒</span>
            <span>Datele tale sunt procesate în siguranță conform GDPR pentru emiterea ofertei.</span>
          </div>
        </div>

        {/* External Compliance Links */}
        <div className="pt-4 border-t border-primary-foreground/10">
          <div className="flex flex-wrap justify-center gap-6 mb-6">
            <a 
              href="https://asfromania.ro" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors underline-offset-4 hover:underline"
            >
              ASF România
            </a>
            <a 
              href="https://anpc.ro" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors underline-offset-4 hover:underline"
            >
              ANPC
            </a>
            <a 
              href="https://www.salfin.ro" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors underline-offset-4 hover:underline"
            >
              SAL-FIN
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-primary-foreground/60">
              © {new Date().getFullYear()} Alpha Insurance SRL. Toate drepturile rezervate.
            </div>
            <div className="flex gap-6">
              {footerLinks.legal.map((link) => (
                <Link 
                  key={link.name}
                  to={link.href}
                  className="text-xs text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="text-xs text-primary-foreground/50">
              CUI: 44202206 | J04/832/2021
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
