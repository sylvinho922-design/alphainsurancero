import { Link } from 'react-router-dom';
import { FileCheck, Car, Globe, Clock, Shield, CheckCircle, ChevronRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Layout from '@/components/layout/Layout';
import rcaImage from '@/assets/rca-insurance.jpg';
import cascoImage from '@/assets/casco-insurance.jpg';

const services = [
  {
    id: 'rca',
    icon: FileCheck,
    title: 'Asigurare RCA',
    subtitle: 'Răspundere Civilă Auto',
    description: 'Asigurarea obligatorie de răspundere civilă auto este esențială pentru circulația pe drumurile publice din România. Polița RCA acoperă daunele cauzate terților în caz de accident.',
    image: rcaImage,
    features: [
      'Acoperire pentru daune materiale și corporale',
      'Valabilitate pe tot teritoriul UE',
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
    id: 'carte-verde',
    icon: Globe,
    title: 'Carte Verde',
    subtitle: 'Asigurare Internațională',
    description: 'Cartea Verde este certificatul internațional de asigurare auto care vă permite să circulați legal în afara granițelor României.',
    features: [
      'Valabilitate în peste 40 de țări',
      'Acoperire conform legislației locale',
      'Emisie imediată',
      'Necesar pentru călătorii în afara UE',
      'Extensie pentru polița RCA',
      'Asistență internațională 24/7',
    ],
    price: 'de la 50 RON / lună',
  },
  {
    id: 'asistenta',
    icon: Clock,
    title: 'Asistență Rutieră',
    subtitle: 'Suport 24/7',
    description: 'Serviciul de asistență rutieră vă oferă sprijin imediat în caz de pană, accident sau orice altă situație neprevăzută pe drum.',
    features: [
      'Disponibilitate 24/7, 365 zile pe an',
      'Tractare în caz de pană sau accident',
      'Asistență la schimbarea roții',
      'Deschidere uși blocate',
      'Alimentare de urgență',
      'Vehicul de înlocuire (opțional)',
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
              Oferim o gamă completă de asigurări auto pentru a vă proteja pe drum și în afara lui. 
              Alegeți protecția potrivită pentru nevoile dumneavoastră.
            </p>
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
                className={`grid lg:grid-cols-2 gap-12 items-center scroll-mt-32 ${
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
                      <div className="absolute bottom-6 left-6 right-6">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/90 backdrop-blur">
                          <service.icon className="h-5 w-5 text-accent" />
                          <span className="font-medium text-foreground">{service.subtitle}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="relative rounded-2xl overflow-hidden shadow-elevated gradient-hero p-12 flex items-center justify-center min-h-[320px]">
                      <div className="text-center">
                        <div className="w-24 h-24 rounded-2xl bg-primary-foreground/10 flex items-center justify-center mx-auto mb-4">
                          <service.icon className="h-12 w-12 text-primary-foreground" />
                        </div>
                        <div className="text-xl font-heading font-semibold text-primary-foreground">
                          {service.subtitle}
                        </div>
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
                    <div className="text-xs text-muted-foreground">
                      * Prețul final depinde de specificațiile vehiculului și istoricul conducătorului
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button asChild className="gradient-accent shadow-lg">
                      <Link to="/contact">
                        Solicită Ofertă
                        <ChevronRight className="ml-2 h-5 w-5" />
                      </Link>
                    </Button>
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
                  <th className="px-6 py-4 text-center font-heading font-semibold">Carte Verde</th>
                  <th className="px-6 py-4 text-center font-heading font-semibold">Asistență</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Obligatorie legal', true, false, 'Afară UE', false],
                  ['Acoperire daune proprii', false, true, false, false],
                  ['Acoperire daune terți', true, false, true, false],
                  ['Furt și vandalism', false, true, false, false],
                  ['Suport 24/7', false, 'Opțional', false, true],
                  ['Valabilitate internațională', 'UE', 'Opțional', true, 'Opțional'],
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
