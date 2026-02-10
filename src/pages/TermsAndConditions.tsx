import Layout from '@/components/layout/Layout';
import { FileText, AlertCircle, Scale, Shield, Users, Clock } from 'lucide-react';

export default function TermsAndConditions() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-hero text-primary-foreground py-16">
        <div className="container-wide">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
              <FileText className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-heading font-bold">Termeni și Condiții</h1>
              <p className="text-primary-foreground/80 mt-1">Ultima actualizare: 2 Februarie 2025</p>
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
                <AlertCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-xl font-heading font-semibold text-foreground mt-0 mb-3">Introducere</h2>
                  <p className="text-muted-foreground mb-0">
                    Bine ați venit pe site-ul Alpha Insurance SRL. Prin accesarea și utilizarea acestui site web, 
                    sunteți de acord să respectați și să fiți obligat de acești termeni și condiții de utilizare. 
                    Vă rugăm să citiți cu atenție aceste condiții înainte de a utiliza serviciile noastre.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 1 */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Scale className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-heading font-semibold text-foreground m-0">1. Definiții</h2>
              </div>
              <div className="pl-13 space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">"Compania"</strong>, <strong className="text-foreground">"Noi"</strong>, <strong className="text-foreground">"Nostru"</strong> se referă la 
                  Alpha Insurance SRL, cu sediul în Nr. 76, Sat Casin, Județul Bacău, 607090, România, 
                  înregistrată la Registrul Comerțului sub nr. J04/832/2021, CUI: 44202206.
                </p>
                <p>
                  <strong className="text-foreground">"Utilizator"</strong>, <strong className="text-foreground">"Dumneavoastră"</strong> se referă la orice persoană 
                  fizică sau juridică care accesează sau utilizează site-ul nostru web.
                </p>
                <p>
                  <strong className="text-foreground">"Servicii"</strong> se referă la serviciile de intermediere în asigurări oferite 
                  de Alpha Insurance SRL, inclusiv dar fără a se limita la: asigurări RCA, CASCO, Carte Verde 
                  și asistență rutieră.
                </p>
              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-heading font-semibold text-foreground m-0">2. Utilizarea Site-ului</h2>
              </div>
              <div className="pl-13 space-y-4 text-muted-foreground">
                <p>Prin utilizarea acestui site, sunteți de acord:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Să furnizați informații corecte, complete și actualizate atunci când completați formulare sau solicitați oferte</li>
                  <li>Să nu utilizați site-ul în scopuri ilegale sau neautorizate</li>
                  <li>Să nu încercați să perturbați funcționarea normală a site-ului</li>
                  <li>Să nu colectați sau stocați date personale ale altor utilizatori fără consimțământul acestora</li>
                  <li>Să respectați toate legile și reglementările aplicabile din România</li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-heading font-semibold text-foreground m-0">3. Servicii de Intermediere</h2>
              </div>
              <div className="pl-13 space-y-4 text-muted-foreground">
                <p>
                  Alpha Insurance SRL acționează în calitate de intermediar în asigurări, conform Legii nr. 236/2018 
                  privind distribuția de asigurări. Suntem autorizați de Autoritatea de Supraveghere Financiară (ASF) 
                  să intermediem contracte de asigurare.
                </p>
                <p>
                  <strong className="text-foreground">Important:</strong> Informațiile și ofertele prezentate pe acest site au caracter informativ 
                  și nu constituie o ofertă fermă de asigurare. Contractul de asigurare se încheie numai după 
                  verificarea și acceptarea de către societatea de asigurare.
                </p>
                <p>Responsabilitățile noastre includ:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Prezentarea corectă a produselor de asigurare disponibile</li>
                  <li>Consultanță în alegerea asigurării potrivite nevoilor dumneavoastră</li>
                  <li>Asistență în completarea documentației necesare</li>
                  <li>Transmiterea cererii către societatea de asigurare</li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">4. Prețuri și Plăți</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Prețurile afișate pe site sunt orientative și pot varia în funcție de profilul de risc 
                  al fiecărui client. Prețul final al poliței de asigurare va fi comunicat după analiza 
                  completă a documentelor și informațiilor furnizate.
                </p>
                <p>
                  Plata primelor de asigurare se efectuează conform condițiilor agreate cu societatea de asigurare. 
                  Alpha Insurance SRL nu percepe comisioane suplimentare clienților pentru serviciile de intermediere.
                </p>
              </div>
            </div>

            {/* Section 5 */}
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">5. Proprietate Intelectuală</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Conținutul acestui site, incluzând dar fără a se limita la texte, grafică, logo-uri, imagini, 
                  și software, este proprietatea Alpha Insurance SRL sau a partenerilor săi și este protejat 
                  de legile privind drepturile de autor și proprietatea intelectuală.
                </p>
                <p>
                  Este interzisă reproducerea, distribuirea sau modificarea conținutului fără acordul 
                  prealabil scris al Alpha Insurance SRL.
                </p>
              </div>
            </div>

            {/* Section 6 */}
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">6. Limitarea Răspunderii</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>Alpha Insurance SRL nu este responsabilă pentru:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Pierderi sau daune rezultate din utilizarea sau imposibilitatea utilizării site-ului</li>
                  <li>Erori sau omisiuni în conținutul site-ului</li>
                  <li>Întreruperi temporare ale funcționării site-ului</li>
                  <li>Acțiuni ale terților care pot afecta securitatea datelor</li>
                  <li>Deciziile luate de societățile de asigurare privind acceptarea sau refuzul asigurării</li>
                </ul>
              </div>
            </div>

            {/* Section 7 */}
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">7. Link-uri către Site-uri Terțe</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Site-ul nostru poate conține link-uri către site-uri web operate de terți. Aceste link-uri 
                  sunt furnizate doar pentru comoditatea dumneavoastră. Nu avem control asupra conținutului 
                  acestor site-uri și nu ne asumăm responsabilitatea pentru ele.
                </p>
              </div>
            </div>

            {/* Section 8 */}
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">8. Modificări ale Termenilor</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Ne rezervăm dreptul de a modifica acești termeni și condiții în orice moment. 
                  Modificările intră în vigoare imediat după publicarea pe site. Continuarea utilizării 
                  site-ului după modificări constituie acceptarea noilor termeni.
                </p>
              </div>
            </div>

            {/* Section 9 */}
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">9. Legislația Aplicabilă</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Acești termeni și condiții sunt guvernați de legislația din România. Orice dispută 
                  va fi soluționată de instanțele competente din România.
                </p>
              </div>
            </div>

            {/* Contact Section */}
            <div className="bg-secondary rounded-2xl p-8 mt-8">
              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-xl font-heading font-semibold text-foreground mt-0 mb-3">Contact</h2>
                  <p className="text-muted-foreground mb-4">
                    Pentru întrebări legate de acești termeni și condiții, ne puteți contacta:
                  </p>
                  <ul className="text-muted-foreground space-y-2">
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
