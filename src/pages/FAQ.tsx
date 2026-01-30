import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, HelpCircle, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Layout from '@/components/layout/Layout';

const faqCategories = [
  {
    name: 'Asigurare RCA',
    faqs: [
      {
        question: 'Ce este asigurarea RCA și de ce am nevoie de ea?',
        answer: 'RCA (Răspundere Civilă Auto) este o asigurare obligatorie conform legii române. Aceasta acoperă daunele pe care le puteți cauza terților (persoane sau bunuri) în caz de accident rutier. Fără o poliță RCA valabilă, nu aveți voie să circulați pe drumurile publice din România.',
      },
      {
        question: 'Cât timp durează emiterea unei polițe RCA?',
        answer: 'La Alpha Insurance, polița RCA poate fi emisă în aceeași zi, de obicei în câteva ore de la primirea documentelor complete. În cazuri urgente, putem finaliza procesul și mai rapid.',
      },
      {
        question: 'Ce documente am nevoie pentru a încheia o poliță RCA?',
        answer: 'Aveți nevoie de: cartea de identitate a proprietarului, certificatul de înmatriculare al vehiculului (sau cartea de identitate a vehiculului pentru mașinile noi), și permisul de conducere al conducătorilor auto principali.',
      },
      {
        question: 'Ce factori influențează prețul RCA?',
        answer: 'Prețul RCA depinde de: vârsta și experiența conducătorilor, istoricul de daune, tipul și puterea vehiculului, localitatea de înmatriculare, și perioada de asigurare aleasă (6 sau 12 luni).',
      },
      {
        question: 'Pot plăti polița RCA în rate?',
        answer: 'Da, oferim posibilitatea de plată în rate pentru polițele RCA. Contactați-ne pentru detalii despre opțiunile disponibile și condițiile aplicabile.',
      },
      {
        question: 'Ce se întâmplă dacă îmi expiră polița RCA?',
        answer: 'Circulația fără RCA valabilă este ilegală și se pedepsește cu amendă între 1.000 și 2.000 lei, plus reținerea certificatului de înmatriculare. În caz de accident, veți fi responsabil personal pentru toate daunele cauzate.',
      },
      {
        question: 'Pot transfera polița RCA la un alt vehicul?',
        answer: 'Nu, polița RCA este legată de vehiculul specific pentru care a fost emisă. Dacă vindeți mașina, puteți solicita rezilierea poliței și rambursarea pro-rata a primei neconsumate.',
      },
      {
        question: 'Ce înseamnă clasa Bonus-Malus?',
        answer: 'Sistemul Bonus-Malus recompensează sau penalizează șoferii în funcție de istoricul de daune. Clasa B0 este punctul de plecare, cu reduceri până la B14 pentru șoferi fără daune și majorări până la M8 pentru cei cu daune frecvente.',
      },
    ],
  },
  {
    name: 'Asigurare CASCO',
    faqs: [
      {
        question: 'Care este diferența dintre RCA și CASCO?',
        answer: 'RCA acoperă daunele pe care le cauzați altora, în timp ce CASCO acoperă daunele propriului vehicul, indiferent de vinovăție. CASCO include și protecție împotriva furtului, vandalismului și calamităților naturale.',
      },
      {
        question: 'Este CASCO obligatoriu?',
        answer: 'Nu, CASCO nu este obligatoriu din punct de vedere legal. Cu toate acestea, este recomandat pentru vehicule noi sau de valoare mare, și este adesea cerut de instituțiile de leasing sau credit auto.',
      },
      {
        question: 'Ce acoperă o poliță CASCO standard?',
        answer: 'O poliță CASCO standard acoperă: daune din accidente (indiferent de culpă), furt total sau parțial, vandalism, incendiu, calamități naturale, și coliziuni cu animale. Pot exista și extensii opționale.',
      },
      {
        question: 'Ce este franșiza la CASCO?',
        answer: 'Franșiza este suma pe care o suportați dumneavoastră în caz de daună. De exemplu, cu o franșiză de 500 lei și o daună de 2000 lei, asigurătorul va plăti 1500 lei. O franșiză mai mare înseamnă o primă mai mică.',
      },
      {
        question: 'Pot alege service-ul pentru reparații?',
        answer: 'Depinde de tipul poliței. La variantele premium, puteți alege orice service autorizat. La variantele standard, asigurătorul poate indica service-uri partenere pentru a beneficia de prețuri negociate.',
      },
      {
        question: 'CASCO acoperă și accesoriile montate ulterior?',
        answer: 'Da, dar trebuie declarate și evaluate separat la încheierea poliței. Accesoriile nedeclarate (sistem audio premium, jante speciale, etc.) nu vor fi acoperite în caz de daună sau furt.',
      },
      {
        question: 'Ce excluderi are polița CASCO?',
        answer: 'Excluderile comune includ: daune cauzate în stare de ebrietate, cursele ilegale, utilizarea comercială nedeclarată, uzura normală, defecțiuni mecanice, și daune intenționate.',
      },
      {
        question: 'Cum se calculează suma asigurată CASCO?',
        answer: 'Suma asigurată se bazează pe valoarea de piață a vehiculului la momentul încheierii poliței. Poate fi o valoare fixă sau o valoare reală (care scade în timp). Vă recomandăm să alegeți varianta potrivită nevoilor dvs.',
      },
    ],
  },
  {
    name: 'Carte Verde',
    faqs: [
      {
        question: 'Ce este Cartea Verde?',
        answer: 'Cartea Verde este certificatul internațional de asigurare auto care dovedește că aveți o asigurare valabilă de răspundere civilă în țara pe care o vizitați. Este necesară pentru călătorii în afara Uniunii Europene.',
      },
      {
        question: 'Am nevoie de Carte Verde pentru călătorii în UE?',
        answer: 'Nu, pentru călătorii în Uniunea Europeană, polița RCA românească este valabilă automat. Cartea Verde este necesară doar pentru țări din afara UE, cum ar fi Turcia, Ucraina, Moldova, Serbia, etc.',
      },
      {
        question: 'Cât costă Cartea Verde?',
        answer: 'Costul Carții Verzi depinde de durata călătoriei și de țara de destinație. Prețurile încep de la aproximativ 50 lei pentru o perioadă scurtă. Contactați-ne pentru o ofertă personalizată.',
      },
      {
        question: 'Pentru ce țări am nevoie de Carte Verde?',
        answer: 'Cartea Verde este necesară pentru: Albania, Azerbaijan, Belarus, Bosnia-Herzegovina, Iran, Israel, Macedonia de Nord, Maroc, Moldova, Muntenegru, Rusia, Serbia, Tunisia, Turcia, Ucraina și altele.',
      },
      {
        question: 'Cât timp este valabilă Cartea Verde?',
        answer: 'Cartea Verde poate fi emisă pentru perioade de la 15 zile până la 12 luni, în funcție de nevoile dvs. Vă recomandăm să alegeți o perioadă care să acopere întreaga durată a călătoriei.',
      },
      {
        question: 'Ce fac dacă am un accident în străinătate?',
        answer: 'Contactați imediat autoritățile locale și completați constatarea amiabilă. Păstrați toate documentele și contactați-ne pentru asistență. Cartea Verde conține numerele de telefon ale birourilor naționale din fiecare țară.',
      },
    ],
  },
  {
    name: 'Daune și Despăgubiri',
    faqs: [
      {
        question: 'Ce fac în caz de accident?',
        answer: 'În caz de accident: 1) Asigurați siguranța tuturor participanților, 2) Apelați 112 dacă sunt răniți, 3) Completați constatarea amiabilă cu celălalt șofer, 4) Fotografiați locul accidentului, 5) Notificați asigurătorul în 24-48 ore.',
      },
      {
        question: 'Cât durează procesul de despăgubire?',
        answer: 'Pentru daunele simple, despăgubirea poate fi procesată în 2-4 săptămâni de la deschiderea dosarului complet. Pentru cazuri complexe sau cu răniți, procesul poate dura mai mult.',
      },
      {
        question: 'Ce este decontarea directă?',
        answer: 'Decontarea directă vă permite să cereți despăgubirea direct de la propriul asigurător RCA, chiar dacă nu sunteți vinovat. Asigurătorul dumneavoastră va recupera apoi suma de la asigurătorul vinovatului.',
      },
      {
        question: 'Ce documente sunt necesare pentru dosar de daună?',
        answer: 'Aveți nevoie de: constatarea amiabilă sau procesul-verbal de la poliție, copii ale documentelor vehiculului și ale permisului, fotografii ale daunelor, facturi pentru reparații (dacă este cazul), și declarația de daună completată.',
      },
      {
        question: 'Pot alege între reparație și despăgubire în bani?',
        answer: 'În general, asigurătorul decide metoda de despăgubire. Pentru CASCO, unele polițe permit alegerea. Pentru RCA, dacă reparația nu este economică (daună totală), veți primi contravaloarea vehiculului.',
      },
      {
        question: 'Ce este dauna totală?',
        answer: 'Dauna totală se declară când costul reparațiilor depășește un anumit procent din valoarea vehiculului (de obicei 70-75%). În acest caz, veți primi o despăgubire egală cu valoarea vehiculului înainte de accident, minus franșiza.',
      },
      {
        question: 'Cum contest o decizie de despăgubire?',
        answer: 'Dacă nu sunteți de acord cu evaluarea, puteți solicita o reevaluare, puteți face o plângere la ASF (Autoritatea de Supraveghere Financiară), sau puteți apela la instanță. Vă recomandăm să ne contactați mai întâi pentru consiliere.',
      },
    ],
  },
  {
    name: 'Asigurări de Călătorie',
    faqs: [
      {
        question: 'Ce acoperă o asigurare de călătorie?',
        answer: 'Asigurarea de călătorie acoperă: cheltuieli medicale de urgență, repatriere, anularea călătoriei, pierderea bagajelor, întârzieri de zbor, și răspundere civilă în străinătate.',
      },
      {
        question: 'Am nevoie de asigurare de călătorie în UE?',
        answer: 'Cardul European de Sănătate oferă acoperire de bază în UE, dar nu include repatriere, anulări sau pierdere bagaje. O asigurare de călătorie oferă protecție completă și este recomandată.',
      },
      {
        question: 'Cât costă o asigurare de călătorie?',
        answer: 'Prețul depinde de destinație, durată, vârstă și nivel de acoperire. Pentru o săptămână în Europa, prețurile încep de la 30-50 lei. Destinațiile cu costuri medicale mari (SUA, Japonia) necesită prime mai mari.',
      },
      {
        question: 'Ce fac dacă am o urgență medicală în străinătate?',
        answer: 'Contactați imediat linia de asistență 24/7 indicată pe poliță. Aceștia vă vor îndruma către spitale partenere și vor gestiona costurile direct. Păstrați toate documentele medicale pentru dosar.',
      },
    ],
  },
  {
    name: 'Plăți și Documente',
    faqs: [
      {
        question: 'Ce metode de plată acceptați?',
        answer: 'Acceptăm plăți prin: transfer bancar, card bancar (online sau la sediu), numerar la sediu, și plată în rate pentru anumite produse. Contactați-ne pentru detalii despre opțiunile disponibile.',
      },
      {
        question: 'Pot primi polița în format electronic?',
        answer: 'Da, toate polițele pot fi emise în format electronic (PDF) și trimise pe email. Polițele electronice au aceeași valabilitate legală ca cele pe hârtie.',
      },
      {
        question: 'Cum îmi reînnoiesc polița?',
        answer: 'Vă vom contacta cu 30 de zile înainte de expirare cu o ofertă de reînnoire. Puteți reînnoi online, telefonic sau la sediul nostru. Reînnoirea anticipată asigură continuitatea acoperirii.',
      },
      {
        question: 'Pot anula o poliță după ce am încheiat-o?',
        answer: 'Da, conform legii aveți dreptul de retragere în 14 zile de la încheierea contractului. După această perioadă, anularea este posibilă în anumite condiții, cu rambursarea pro-rata a primei.',
      },
    ],
  },
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-hero section-padding">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Întrebări Frecvente
            </h1>
            <p className="text-xl text-primary-foreground/80">
              Găsiți răspunsuri la cele mai comune întrebări despre asigurările auto.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto">
            {faqCategories.map((category, categoryIndex) => (
              <div key={category.name} className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center">
                    <HelpCircle className="h-5 w-5 text-accent-foreground" />
                  </div>
                  <h2 className="text-2xl font-heading font-bold text-foreground">
                    {category.name}
                  </h2>
                </div>

                <div className="space-y-4">
                  {category.faqs.map((faq, faqIndex) => {
                    const itemId = `${categoryIndex}-${faqIndex}`;
                    const isOpen = openItems[itemId];

                    return (
                      <div
                        key={itemId}
                        className="bg-card rounded-xl border border-border overflow-hidden transition-shadow hover:shadow-soft"
                      >
                        <button
                          onClick={() => toggleItem(itemId)}
                          className="w-full px-6 py-4 flex items-center justify-between text-left"
                        >
                          <span className="font-medium text-foreground pr-4">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`h-5 w-5 text-muted-foreground flex-shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-4 animate-fade-in">
                            <p className="text-muted-foreground leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="section-padding bg-secondary/30">
        <div className="container-wide">
          <div className="max-w-2xl mx-auto text-center">
            <MessageCircle className="h-16 w-16 text-accent mx-auto mb-6" />
            <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
              Nu Ați Găsit Răspunsul?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Echipa noastră este aici pentru a vă ajuta. Contactați-ne și vă vom răspunde în cel mai scurt timp.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="gradient-accent shadow-lg">
                <Link to="/contact">
                  Contactează-ne
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <a href="tel:+40700000000">
                  Sună: +40 700 000 000
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
