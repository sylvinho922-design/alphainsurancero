import Layout from '@/components/layout/Layout';
import { Shield, Database, Lock, Eye, UserCheck, Trash2, AlertTriangle, Mail } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-hero text-primary-foreground py-16">
        <div className="container-wide">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
              <Shield className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-heading font-bold">Politica de Confidențialitate</h1>
              <p className="text-primary-foreground/80 mt-1">Ultima actualizare: 2 Februarie 2025</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-wide max-w-4xl">
          <div className="prose prose-lg max-w-none">
            
            {/* GDPR Notice */}
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 mb-8">
              <div className="flex items-start gap-4">
                <Lock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-xl font-heading font-semibold text-foreground mt-0 mb-3">Angajamentul Nostru GDPR</h2>
                  <p className="text-muted-foreground mb-0">
                    Alpha Insurance SRL respectă Regulamentul (UE) 2016/679 (GDPR) și legislația românească 
                    privind protecția datelor cu caracter personal. Protejăm confidențialitatea și securitatea 
                    datelor dumneavoastră personale.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 1 */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Database className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-heading font-semibold text-foreground m-0">1. Operatorul de Date</h2>
              </div>
              <div className="pl-13 space-y-4 text-muted-foreground">
                <p>Operatorul de date cu caracter personal este:</p>
                <div className="bg-card rounded-xl p-6 border border-border">
                  <p className="mb-2"><strong className="text-foreground">Alpha Insurance SRL</strong></p>
                  <ul className="space-y-1 text-sm">
                    <li><strong>Sediu:</strong> Strada Radu Rosetti, Nr. 4, Onești, Jud. Bacău, România</li>
                    <li><strong>CUI:</strong> 44202206</li>
                    <li><strong>Nr. Reg. Com.:</strong> J04/832/2021</li>
                    <li><strong>Email:</strong> officeautototalplus@gmail.com</li>
                    <li><strong>Telefon:</strong> 0755 365 650</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Eye className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-heading font-semibold text-foreground m-0">2. Datele pe Care le Colectăm</h2>
              </div>
              <div className="pl-13 space-y-4 text-muted-foreground">
                <p>Prin intermediul formularului de contact și al solicitărilor de ofertă, colectăm:</p>
                
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-card rounded-xl p-5 border border-border">
                    <h4 className="font-semibold text-foreground mb-2">Date de Identificare</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Nume și prenume</li>
                      <li>• Adresă de email</li>
                      <li>• Număr de telefon</li>
                    </ul>
                  </div>
                  <div className="bg-card rounded-xl p-5 border border-border">
                    <h4 className="font-semibold text-foreground mb-2">Date despre Solicitare</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Tipul serviciului dorit</li>
                      <li>• Data și ora preferată</li>
                      <li>• Mesajul/detaliile cererii</li>
                    </ul>
                  </div>
                </div>

                <p>
                  <strong className="text-foreground">Date colectate automat:</strong> Adresa IP, tipul browserului, 
                  paginile vizitate și durata vizitei (prin cookie-uri analitice, cu consimțământul dumneavoastră).
                </p>
              </div>
            </div>

            {/* Section 3 */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <UserCheck className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-heading font-semibold text-foreground m-0">3. Scopul și Temeiul Prelucrării</h2>
              </div>
              <div className="pl-13 space-y-4 text-muted-foreground">
                <p>Prelucrăm datele dumneavoastră personale pentru:</p>
                
                <div className="space-y-4">
                  <div className="bg-card rounded-xl p-5 border border-border">
                    <h4 className="font-semibold text-foreground mb-2">Executarea Contractului (Art. 6(1)(b) GDPR)</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Procesarea solicitărilor de ofertă pentru asigurări</li>
                      <li>• Comunicarea cu dumneavoastră referitor la serviciile solicitate</li>
                      <li>• Întocmirea și transmiterea documentației de asigurare</li>
                    </ul>
                  </div>
                  
                  <div className="bg-card rounded-xl p-5 border border-border">
                    <h4 className="font-semibold text-foreground mb-2">Obligație Legală (Art. 6(1)(c) GDPR)</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Respectarea obligațiilor legale privind activitatea de intermediere în asigurări</li>
                      <li>• Raportări către Autoritatea de Supraveghere Financiară (ASF)</li>
                    </ul>
                  </div>
                  
                  <div className="bg-card rounded-xl p-5 border border-border">
                    <h4 className="font-semibold text-foreground mb-2">Interes Legitim (Art. 6(1)(f) GDPR)</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Îmbunătățirea serviciilor noastre</li>
                      <li>• Analiza statistică a utilizării site-ului</li>
                    </ul>
                  </div>

                  <div className="bg-card rounded-xl p-5 border border-border">
                    <h4 className="font-semibold text-foreground mb-2">Consimțământ (Art. 6(1)(a) GDPR)</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Trimiterea de comunicări de marketing (numai cu acordul explicit)</li>
                      <li>• Utilizarea cookie-urilor non-esențiale</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">4. Destinatarii Datelor</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>Datele dumneavoastră pot fi transmise către:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong className="text-foreground">Societăți de asigurare partenere</strong> - pentru procesarea și emiterea polițelor de asigurare</li>
                  <li><strong className="text-foreground">Furnizori de servicii IT</strong> - pentru găzduirea și întreținerea site-ului web (cu clauze contractuale de confidențialitate)</li>
                  <li><strong className="text-foreground">Autorități competente</strong> - când legea impune acest lucru (ASF, ANAF, instanțe judecătorești)</li>
                </ul>
                <p>
                  <strong className="text-foreground">Nu vindem și nu închiriem</strong> datele dumneavoastră personale către terți 
                  în scopuri de marketing.
                </p>
              </div>
            </div>

            {/* Section 5 */}
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">5. Durata Stocării</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>Păstrăm datele dumneavoastră personale:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong className="text-foreground">Solicitări de ofertă neacceptate:</strong> 1 an de la data solicitării</li>
                  <li><strong className="text-foreground">Documente contractuale:</strong> 10 ani de la încheierea relației contractuale (conform obligațiilor legale)</li>
                  <li><strong className="text-foreground">Date din formularul de contact:</strong> 2 ani de la ultima interacțiune</li>
                  <li><strong className="text-foreground">Cookie-uri:</strong> conform duratei specificate în Politica de Cookie-uri</li>
                </ul>
              </div>
            </div>

            {/* Section 6 - Rights */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-heading font-semibold text-foreground m-0">6. Drepturile Dumneavoastră</h2>
              </div>
              <div className="pl-13 space-y-4 text-muted-foreground">
                <p>Conform GDPR, aveți următoarele drepturi:</p>
                
                <div className="grid gap-3">
                  <div className="flex items-start gap-3 bg-card rounded-lg p-4 border border-border">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Eye className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">Dreptul de Acces</h4>
                      <p className="text-sm mt-1">Puteți solicita o copie a datelor pe care le deținem despre dumneavoastră</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 bg-card rounded-lg p-4 border border-border">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <UserCheck className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">Dreptul la Rectificare</h4>
                      <p className="text-sm mt-1">Puteți solicita corectarea datelor inexacte sau incomplete</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 bg-card rounded-lg p-4 border border-border">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Trash2 className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">Dreptul la Ștergere ("Dreptul de a fi uitat")</h4>
                      <p className="text-sm mt-1">Puteți solicita ștergerea datelor în anumite circumstanțe</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 bg-card rounded-lg p-4 border border-border">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Lock className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">Dreptul la Restricționarea Prelucrării</h4>
                      <p className="text-sm mt-1">Puteți solicita limitarea prelucrării datelor în anumite situații</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 bg-card rounded-lg p-4 border border-border">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Database className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">Dreptul la Portabilitatea Datelor</h4>
                      <p className="text-sm mt-1">Puteți primi datele într-un format structurat și transmisibil</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 bg-card rounded-lg p-4 border border-border">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">Dreptul la Opoziție</h4>
                      <p className="text-sm mt-1">Puteți să vă opuneți prelucrării bazate pe interesul legitim sau în scop de marketing</p>
                    </div>
                  </div>
                </div>

                <p className="mt-4">
                  Pentru exercitarea acestor drepturi, ne puteți contacta la adresa de email: 
                  <a href="mailto:officeautototalplus@gmail.com" className="text-primary font-medium"> officeautototalplus@gmail.com</a>
                </p>
              </div>
            </div>

            {/* Section 7 */}
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">7. Securitatea Datelor</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>Implementăm măsuri tehnice și organizatorice adecvate pentru protejarea datelor, inclusiv:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Criptarea datelor în tranzit (HTTPS/SSL)</li>
                  <li>Acces restricționat la date pe bază de roluri</li>
                  <li>Backup-uri regulate ale datelor</li>
                  <li>Instruirea personalului privind protecția datelor</li>
                </ul>
              </div>
            </div>

            {/* Section 8 */}
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">8. Cookie-uri</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Site-ul nostru utilizează cookie-uri pentru a îmbunătăți experiența de navigare. 
                  Pentru detalii complete despre tipurile de cookie-uri utilizate și modul de gestionare, 
                  consultați <a href="/cookies" className="text-primary font-medium">Politica de Cookie-uri</a>.
                </p>
              </div>
            </div>

            {/* Section 9 */}
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">9. Modificări ale Politicii</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Această politică poate fi actualizată periodic. Versiunea curentă va fi întotdeauna 
                  disponibilă pe această pagină, cu data ultimei actualizări afișată în partea de sus. 
                  Vă încurajăm să verificați periodic această pagină.
                </p>
              </div>
            </div>

            {/* Section 10 - Complaints */}
            <div className="bg-secondary rounded-2xl p-8 mt-8">
              <div className="flex items-start gap-4">
                <AlertTriangle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-xl font-heading font-semibold text-foreground mt-0 mb-3">10. Plângeri</h2>
                  <p className="text-muted-foreground mb-4">
                    Dacă considerați că prelucrarea datelor dumneavoastră încalcă GDPR, aveți dreptul 
                    să depuneți o plângere la:
                  </p>
                  <div className="bg-card rounded-xl p-5 border border-border">
                    <p className="font-semibold text-foreground mb-2">Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP)</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li><strong>Adresă:</strong> B-dul G-ral. Gheorghe Magheru 28-30, Sector 1, București</li>
                      <li><strong>Email:</strong> anspdcp@dataprotection.ro</li>
                      <li><strong>Website:</strong> www.dataprotection.ro</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Section */}
            <div className="bg-card rounded-2xl p-8 mt-8 border border-border">
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-xl font-heading font-semibold text-foreground mt-0 mb-3">Contact pentru Protecția Datelor</h2>
                  <p className="text-muted-foreground mb-4">
                    Pentru orice întrebări legate de această politică sau de datele dumneavoastră personale:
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
