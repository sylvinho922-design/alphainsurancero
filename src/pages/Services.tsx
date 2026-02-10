import { Link } from 'react-router-dom';
import { FileCheck, Car, CarFront, Clock, Shield, CheckCircle, ChevronRight, Phone, FileWarning, Mail, MessageSquare, Zap, BadgeCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Layout from '@/components/layout/Layout';
import WhatsAppCTA from '@/components/WhatsAppCTA';
import rcaImage from '@/assets/rca-insurance.jpg';
import cascoImage from '@/assets/casco-insurance.jpg';
import rentACarImage from '@/assets/rent-a-car.jpg';
import dosareDaunaBg from '@/assets/dosare-dauna-bg.jpg';
import tractariBg from '@/assets/tractari-bg.jpg';

const services = [
  {
    id: 'rca',
    icon: FileCheck,
    title: 'Asigurare RCA',
    subtitle: 'Răspundere Civilă Auto',
    description: 'Asigurarea obligatorie de răspundere civilă auto este esențială pentru circulația pe drumurile publice din România. Polița RCA acoperă daunele cauzate terților în caz de accident. Include și Carte Verde pentru deplasări internaționale.',
    image: rcaImage,
    features: [
      'Acoperire pentru daune materiale și corporale',
      'Valabilitate pe tot teritoriul UE + Carte Verde inclusă',
      'Emisie rapidă a poliței',
      'Prețuri competitive de la mai mulți asigurători',
      'Asistență în caz de accident',
      'Decontare directă disponibilă',
    ],
    price: 'de la 250 RON / an',
  },
  {
    id: 'casco',
    icon: Car,
    title: 'Asigurare CASCO',
    subtitle: 'Protecție Completă',
    description: 'Asigurarea CASCO oferă protecție completă pentru vehiculul tău împotriva furtului, daunelor parțiale sau totale, indiferent de vinovăție.',
    image: cascoImage,
    features: [
      'Acoperire pentru furt total sau parțial',
      'Daune din accidente, indiferent de culpă',
      'Protecție împotriva calamităților naturale',
      'Vandalism și acte de terți',
      'Avarii mecanice (opțional)',
      'Înlocuirea geamurilor și parbrizului',
    ],
    price: 'de la 500 RON / an',
  },
  {
    id: 'dosare-dauna',
    icon: FileWarning,
    title: 'Dosare de Daună & Mașină la Schimb',
    subtitle: 'Asistență Completă',
    description: 'În caz de accident, nu ești singur. Îți deschidem dosarul de daună și gestionăm întreaga birocrație pentru soluționare. Beneficiu VIP: Îți oferim Mașină la Schimb GRATUIT pe toată durata reparației/soluționării dosarului.',
    image: dosareDaunaBg,
    features: [
      'Deschidere dosar de daună complet',
      'Gestionarea întregii birocrații',
      'Mașină la Schimb GRATUIT',
      'Consultant Daune Dedicat 24/7',
      'Urmărirea dosarului până la soluționare',
      'Asistență la constatarea amiabilă',
    ],
    price: 'Serviciu inclus',
    isMagnet: true,
  },
  {
    id: 'inchirieri-auto',
    icon: CarFront,
    title: 'Închirieri Auto',
    subtitle: 'Mobilitate Modernă',
    description: 'Pregătim o flotă modernă pentru nevoile tale de mobilitate. Serviciul de închirieri auto Alpha va fi disponibil în curând în Onești și împrejurimi.',
    image: rentACarImage,
    features: [
      'Flotă modernă și întreținută',
      'Prețuri competitive',
      'Închiriere pe termen scurt sau lung',
      'Disponibil în Onești și împrejurimi',
    ],
    price: 'În curând',
    isComingSoon: true,
  },
  {
    id: 'asistenta',
    icon: Clock,
    title: 'Asistență Rutieră & Tractări Auto',
    subtitle: 'Suport 24/7',
    description: 'Serviciul de asistență rutieră și tractări auto vă oferă sprijin imediat în caz de pană, accident sau orice altă situație neprevăzută pe drum. Cele mai avantajoase prețuri pentru tractări auto în zona Onești/Bacău.',
    image: tractariBg,
    features: [
      'Disponibilitate 24/7, 365 zile pe an',
      'Tractări auto la cele mai avantajoase prețuri',
      'Intervenție rapidă în zona Onești/Bacău',
      'Asistență la schimbarea roții',
      'Deschidere uși blocate',
      'Alimentare de urgență',
    ],
    price: 'de la 100 RON / an',
  },
];

export default function Services() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-hero section-padding">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Serviciile Noastre
            </h1>
            <p className="text-xl text-primary-foreground/80">
              Oferim o gamă completă de asigurări auto și servicii conexe pentru a vă proteja pe drum și în afara lui. 
              Alegeți protecția potrivită pentru nevoile dumneavoastră.
            </p>
          </div>
        </div>
      </section>

      {/* Delivery Visibility Banner */}
      <section className="py-6 bg-accent/5 border-b border-accent/20">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <Mail className="h-5 w-5 text-accent" />
              </div>
              <span className="text-foreground font-medium">Polița ta ajunge instant pe Email</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#25D366]/10 flex items-center justify-center">
                <MessageSquare className="h-5 w-5 text-[#25D366]" />
              </div>
              <span className="text-foreground font-medium">Sau direct pe WhatsApp</span>
            </div>
            <Badge variant="secondary" className="text-sm px-4 py-1.5">
              <Zap className="h-3.5 w-3.5 mr-1.5" />
              Emitem polița pe loc, oriunde te-ai afla
            </Badge>
          </div>
        </div>
      </section>

      {/* Trust Badge */}
      <section className="py-4 bg-primary/5 border-b border-primary/10">
        <div className="container-wide">
          <div className="flex items-center justify-center gap-3">
            <BadgeCheck className="h-6 w-6 text-accent" />
            <span className="text-lg font-heading font-semibold text-foreground">Consultant Daune Dedicat 24/7</span>
            <BadgeCheck className="h-6 w-6 text-accent" />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div 
                key={service.id}
                id={service.id}
                className={`grid lg:grid-cols-2 gap-12 items-center scroll-mt-24 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  {service.image ? (
                    <div className="relative rounded-2xl overflow-hidden shadow-elevated">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-80 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                      <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/90 backdrop-blur">
                          <service.icon className="h-5 w-5 text-accent" />
                          <span className="font-medium text-foreground">{service.subtitle}</span>
                        </div>
                        {'isComingSoon' in service && service.isComingSoon && (
                          <Badge className="bg-warning text-warning-foreground">În curând</Badge>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className={`relative rounded-2xl overflow-hidden shadow-elevated p-12 flex items-center justify-center min-h-[320px] ${'isMagnet' in service && service.isMagnet ? 'bg-gradient-to-br from-accent/90 to-accent' : 'gradient-hero'}`}>
                      <div className="text-center">
                        <div className={`w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-4 ${'isMagnet' in service && service.isMagnet ? 'bg-accent-foreground/10' : 'bg-primary-foreground/10'}`}>
                          <service.icon className={`h-12 w-12 ${'isMagnet' in service && service.isMagnet ? 'text-accent-foreground' : 'text-primary-foreground'}`} />
                        </div>
                        <div className={`text-xl font-heading font-semibold ${'isMagnet' in service && service.isMagnet ? 'text-accent-foreground' : 'text-primary-foreground'}`}>
                          {service.subtitle}
                        </div>
                        {'isMagnet' in service && service.isMagnet && (
                          <div className="mt-4">
                            <Badge className="bg-accent-foreground/20 text-accent-foreground text-sm px-3 py-1">
                              ✨ Mașină la Schimb GRATUIT
                            </Badge>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
                    <service.icon className="h-4 w-4" />
                    <span>{service.subtitle}</span>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                    {service.title}
                  </h2>
                  
                  <p className="text-lg text-muted-foreground mb-6">
                    {service.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3 mb-6">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-secondary/50 rounded-xl mb-6">
                    <div>
                      <div className="text-sm text-muted-foreground">Preț orientativ</div>
                      <div className="text-2xl font-heading font-bold text-accent">{service.price}</div>
                    </div>
                    {'isComingSoon' in service && service.isComingSoon ? (
                      <div className="text-xs text-muted-foreground">
                        * Serviciul va fi disponibil în curând în Onești și împrejurimi
                      </div>
                    ) : (
                      <div className="text-xs text-muted-foreground">
                        * Prețul final depinde de specificațiile vehiculului și istoricul conducătorului
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-4">
                    {'isMagnet' in service && service.isMagnet ? (
                      <WhatsAppCTA 
                        variant="section" 
                        className="gradient-accent shadow-lg"
                        label="Asistență Daune"
                      />
                    ) : (
                      <Button asChild className="gradient-accent shadow-lg">
                        <Link to="/contact">
                          Solicită Ofertă
                          <ChevronRight className="ml-2 h-5 w-5" />
                        </Link>
                      </Button>
                    )}
                    <Button asChild variant="outline">
                      <a href="tel:+40755365650">
                        <Phone className="mr-2 h-5 w-5" />
                        Sună Acum
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-padding bg-secondary/30">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Comparație Rapidă
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Alege protecția potrivită pentru tine
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-card rounded-xl shadow-card overflow-hidden">
              <thead>
                <tr className="gradient-hero text-primary-foreground">
                  <th className="px-6 py-4 text-left font-heading font-semibold">Caracteristică</th>
                  <th className="px-6 py-4 text-center font-heading font-semibold">RCA</th>
                  <th className="px-6 py-4 text-center font-heading font-semibold">CASCO</th>
                  <th className="px-6 py-4 text-center font-heading font-semibold">Dosare Daună</th>
                  <th className="px-6 py-4 text-center font-heading font-semibold">Asistență</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Obligatorie legal', true, false, false, false],
                  ['Acoperire daune proprii', false, true, true, false],
                  ['Acoperire daune terți', true, false, false, false],
                  ['Furt și vandalism', false, true, false, false],
                  ['Mașină la schimb', false, 'Opțional', true, false],
                  ['Suport 24/7', false, 'Opțional', true, true],
                  ['Carte Verde inclusă', true, false, false, false],
                ].map((row, i) => (
                  <tr key={i} className="border-t border-border">
                    <td className="px-6 py-4 font-medium text-foreground">{row[0]}</td>
                    {[1, 2, 3, 4].map((col) => (
                      <td key={col} className="px-6 py-4 text-center">
                        {row[col] === true ? (
                          <CheckCircle className="h-5 w-5 text-success mx-auto" />
                        ) : row[col] === false ? (
                          <span className="text-muted-foreground">—</span>
                        ) : (
                          <span className="text-sm text-foreground">{row[col]}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding gradient-hero">
        <div className="container-wide text-center">
          <Shield className="h-16 w-16 text-primary-foreground/50 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Nu Știi Ce Asigurare Ai Nevoie?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Echipa noastră de consultanți te va ajuta să alegi protecția potrivită pentru tine și vehiculul tău.
          </p>
          <Button 
            asChild 
            size="lg" 
            className="gradient-gold text-primary font-semibold px-8 shadow-elevated"
          >
            <Link to="/contact">
              Solicită Consultanță Gratuită
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
