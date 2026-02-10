import Layout from '@/components/layout/Layout';
import { Cookie, Shield, Settings, BarChart3, Clock, Mail } from 'lucide-react';

export default function CookiePolicy() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-hero text-primary-foreground py-16">
        <div className="container-wide">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
              <Cookie className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-heading font-bold">Politica de Cookie-uri</h1>
              <p className="text-primary-foreground/80 mt-1">Ultima actualizare: 10 Februarie 2026</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-wide max-w-4xl">
          <div className="prose prose-lg max-w-none">

            {/* Introduction */}
            <div className="bg-card rounded-2xl p-8 shadow-sm border border-border mb-8">
              <div className="flex items-start gap-4">
                <Shield className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-xl font-heading font-semibold text-foreground mt-0 mb-3">Ce sunt cookie-urile?</h2>
                  <p className="text-muted-foreground mb-0">
                    Cookie-urile sunt fișiere text de mici dimensiuni stocate pe dispozitivul dumneavoastră 
                    (computer, telefon, tabletă) atunci când vizitați un site web. Acestea sunt utilizate pe 
                    scară largă pentru a asigura funcționarea corectă a site-urilor, pentru a îmbunătăți 
                    experiența utilizatorului și pentru a furniza informații proprietarilor site-ului.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 1 */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Settings className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-heading font-semibold text-foreground m-0">1. Tipuri de Cookie-uri Utilizate</h2>
              </div>
              <div className="pl-13 space-y-4 text-muted-foreground">

                <div className="bg-card rounded-xl p-5 border border-border">
                  <h4 className="font-semibold text-foreground mb-2">Cookie-uri Strict Necesare</h4>
                  <p className="text-sm mb-2">
                    Aceste cookie-uri sunt esențiale pentru funcționarea site-ului și nu pot fi dezactivate. 
                    Sunt setate ca răspuns la acțiunile dumneavoastră, cum ar fi completarea formularelor 
                    sau setarea preferințelor de confidențialitate.
                  </p>
                  <ul className="text-sm space-y-1">
                    <li>• Sesiunea de navigare</li>
                    <li>• Preferințele de consimțământ pentru cookie-uri</li>
                    <li>• Securitatea formularelor (protecție CSRF)</li>
                  </ul>
                </div>

                <div className="bg-card rounded-xl p-5 border border-border">
                  <h4 className="font-semibold text-foreground mb-2">Cookie-uri de Performanță și Analiză</h4>
                  <p className="text-sm mb-2">
                    Ne permit să numărăm vizitele și sursele de trafic pentru a măsura și îmbunătăți 
                    performanța site-ului. Toate informațiile colectate sunt agregate și anonimizate.
                  </p>
                  <ul className="text-sm space-y-1">
                    <li>• Numărul de vizitatori și paginile vizitate</li>
                    <li>• Durata sesiunii de navigare</li>
                    <li>• Sursa de trafic (cum ați ajuns pe site)</li>
                  </ul>
                </div>

                <div className="bg-card rounded-xl p-5 border border-border">
                  <h4 className="font-semibold text-foreground mb-2">Cookie-uri Funcționale</h4>
                  <p className="text-sm mb-2">
                    Permit site-ului să ofere funcționalități îmbunătățite și personalizare. Pot fi 
                    setate de noi sau de furnizori terți ale căror servicii le-am adăugat pe paginile noastre.
                  </p>
                  <ul className="text-sm space-y-1">
                    <li>• Limba preferată</li>
                    <li>• Regiunea dumneavoastră</li>
                    <li>• Integrarea cu Google Maps pentru localizare</li>
                  </ul>
                </div>

              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <BarChart3 className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-heading font-semibold text-foreground m-0">2. Cookie-uri Terțe</h2>
              </div>
              <div className="pl-13 space-y-4 text-muted-foreground">
                <p>Pe site-ul nostru pot fi utilizate cookie-uri de la următorii furnizori terți:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong className="text-foreground">Google Maps</strong> — pentru afișarea hărții cu locația sediului nostru. 
                    Google poate colecta date conform <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Politicii de Confidențialitate Google</a>.
                  </li>
                  <li>
                    <strong className="text-foreground">Cloudflare Turnstile</strong> — pentru protecția împotriva roboților 
                    și a abuzurilor pe formularele de contact.
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-heading font-semibold text-foreground m-0">3. Durata de Stocare</h2>
              </div>
              <div className="pl-13 space-y-4 text-muted-foreground">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-card rounded-xl p-5 border border-border">
                    <h4 className="font-semibold text-foreground mb-2">Cookie-uri de Sesiune</h4>
                    <p className="text-sm">
                      Sunt temporare și se șterg automat la închiderea browserului. Sunt utilizate 
                      pentru funcționalitățile de bază ale site-ului.
                    </p>
                  </div>
                  <div className="bg-card rounded-xl p-5 border border-border">
                    <h4 className="font-semibold text-foreground mb-2">Cookie-uri Persistente</h4>
                    <p className="text-sm">
                      Rămân pe dispozitivul dumneavoastră pentru o perioadă determinată (de obicei 
                      între 30 de zile și 2 ani) sau până când le ștergeți manual.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">4. Cum Puteți Gestiona Cookie-urile</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Puteți controla și gestiona cookie-urile prin setările browserului dumneavoastră. 
                  Majoritatea browserelor vă permit să:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Vizualizați cookie-urile stocate pe dispozitivul dumneavoastră</li>
                  <li>Ștergeți cookie-urile individual sau pe toate odată</li>
                  <li>Blocați cookie-urile de la anumite site-uri sau de la toate site-urile</li>
                  <li>Setați browserul să vă notifice atunci când un site dorește să plaseze un cookie</li>
                </ul>
                <p>
                  <strong className="text-foreground">Atenție:</strong> Dezactivarea cookie-urilor strict necesare poate 
                  afecta funcționarea corectă a site-ului, inclusiv completarea formularelor de solicitare a ofertelor.
                </p>
              </div>
            </div>

            {/* Section 5 */}
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">5. Temeiul Legal</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Utilizăm cookie-urile strict necesare pe baza interesului nostru legitim de a asigura 
                  funcționarea corectă și securitatea site-ului (Art. 6(1)(f) GDPR).
                </p>
                <p>
                  Cookie-urile de performanță, funcționale și de marketing sunt utilizate numai cu 
                  consimțământul dumneavoastră explicit (Art. 6(1)(a) GDPR), conform Directivei ePrivacy 
                  și Legii nr. 506/2004 privind prelucrarea datelor cu caracter personal și protecția 
                  vieții private în sectorul comunicațiilor electronice.
                </p>
              </div>
            </div>

            {/* Section 6 */}
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">6. Modificări ale Politicii de Cookie-uri</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Ne rezervăm dreptul de a actualiza această Politică de Cookie-uri în orice moment. 
                  Orice modificare va fi publicată pe această pagină cu data actualizării revizuită. 
                  Vă recomandăm să consultați periodic această pagină.
                </p>
              </div>
            </div>

            {/* Contact Section */}
            <div className="bg-secondary rounded-2xl p-8 mt-8">
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-xl font-heading font-semibold text-foreground mt-0 mb-3">Contact</h2>
                  <p className="text-muted-foreground mb-4">
                    Pentru orice întrebări referitoare la utilizarea cookie-urilor pe site-ul nostru, 
                    ne puteți contacta:
                  </p>
                  <ul className="text-muted-foreground space-y-2">
                    <li><strong className="text-foreground">Alpha Insurance SRL</strong></li>
                    <li><strong className="text-foreground">Email:</strong> officeautototalplus@gmail.com</li>
                    <li><strong className="text-foreground">Telefon:</strong> 0755 365 650</li>
                    <li><strong className="text-foreground">Adresă:</strong> Strada Radu Rosetti, Nr. 4, Onești, Jud. Bacău, România</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
