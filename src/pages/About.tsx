import { Link } from 'react-router-dom';
import { Shield, Target, Users, Award, CheckCircle, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Layout from '@/components/layout/Layout';
import officeImage from '@/assets/office-atmosphere.jpg';
const values = [{
  icon: Shield,
  title: 'Încredere',
  description: 'Construim relații de lungă durată bazate pe onestitate și transparență.'
}, {
  icon: Target,
  title: 'Profesionalism',
  description: 'Echipa noastră de experți oferă consultanță de înaltă calitate.'
}, {
  icon: Users,
  title: 'Orientare către Client',
  description: 'Punem nevoile clienților pe primul loc în tot ceea ce facem.'
}, {
  icon: Award,
  title: 'Excelență',
  description: 'Ne străduim să oferim cele mai bune servicii din industrie.'
}];
const milestones = [{
  year: '2009',
  title: 'Începutul',
  description: 'Debutul în lumea asigurărilor. Primii pași în înțelegerea nevoilor clienților și gestionarea primelor polițe RCA și CASCO.'
}, {
  year: '2013',
  title: 'Expertiza în Daune',
  description: 'Aprofundarea proceselor de despăgubire. Am învățat că un broker bun se cunoaște în momentul accidentului, nu doar la semnarea poliței.'
}, {
  year: '2017',
  title: 'Consolidarea',
  description: 'Peste un deceniu de activitate. Construirea unei rețele solide de parteneri și soluționarea a sute de cazuri complexe de asistență rutieră.'
}, {
  year: '2021',
  title: 'Nașterea Alpha Insurance',
  description: 'Lansarea brokerajului Alpha Insurance în Onești. Am combinat toată experiența acumulată din 2009 cu tehnologia de ultimă generație pentru a oferi servicii rapide și transparente.'
}, {
  year: '2025',
  title: 'Inovație & Digitalizare',
  description: 'Digitalizarea proceselor prin scanare foto și servicii integrate de mașină la schimb gratis.'
}];
export default function About() {
  return <Layout>
      {/* Hero Section */}
      <section className="gradient-hero section-padding">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Despre Alpha Insurance
            </h1>
            <p className="text-xl text-primary-foreground/80">Peste 15 ani de experiență în asigurări, culminând cu lansarea unui brokeraj modern în 2021.</p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                Povestea Noastră
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>Alpha Insurance SRL a fost lansat în 2021, dar experiența noastră în domeniul asigurărilor începe din 2009 — peste 15 ani de activitate continuă. Această fundație solidă de expertiză constituie temelia brokerajului modern pe care l-am construit în Onești, județul Bacău.</p>
                <p>
                  Am trecut prin toate etapele industriei: de la gestionarea primelor polițe RCA și CASCO, 
                  la soluționarea a sute de dosare de daună complexe și construirea unei rețele de 
                  parteneri de încredere printre cei mai importanți asigurători din România.
                </p>
                <p>
                  În 2021, am decis să combinăm toată această experiență cu tehnologia de ultimă 
                  generație — scanare foto pentru oferte instant, servicii digitale rapide și transparente, 
                  și asistență completă de la poliță până la despăgubire.
                </p>
              </div>
              
              <div className="mt-8 p-6 bg-secondary/50 rounded-xl">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-3xl font-heading font-bold text-accent">50000+</div>
                    <div className="text-sm text-muted-foreground">Clienți Activi</div>
                  </div>
                  <div>
                    <div className="text-3xl font-heading font-bold text-accent">100000+</div>
                    <div className="text-sm text-muted-foreground">Polițe Emise</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img src={officeImage} alt="Birou modern de asigurări Alpha Insurance" className="rounded-2xl shadow-elevated w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Valorile Noastre
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Principiile care ne ghidează în fiecare interacțiune cu clienții noștri.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => <Card key={value.title} className="border-border hover:shadow-card transition-shadow text-center animate-fade-in" style={{
            animationDelay: `${index * 0.1}s`
          }}>
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-7 w-7 text-accent-foreground" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>)}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Evoluția Noastră
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              De la primii pași în 2009 până la brokerajul modern de astăzi.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border" />
              
              {milestones.map((milestone, index) => <div key={milestone.year} className={`relative flex items-center gap-6 mb-8 animate-fade-in ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`} style={{
              animationDelay: `${index * 0.15}s`
            }}>
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full gradient-accent flex items-center justify-center z-10">
                    <CheckCircle className="h-4 w-4 text-accent-foreground" />
                  </div>
                  
                  <div className={`ml-14 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <Card className="border-border hover:shadow-card transition-shadow">
                      <CardContent className="p-6">
                        <div className="text-accent font-heading font-bold text-xl mb-1">
                          {milestone.year}
                        </div>
                        <h3 className="font-heading font-semibold text-foreground mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {milestone.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>)}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding gradient-hero">
        <div className="container-wide text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Vrei să Faci Parte din Povestea Noastră?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Contactează-ne astăzi și hai să construim împreună un viitor sigur pentru tine și vehiculul tău.
          </p>
          <Button asChild size="lg" className="gradient-gold text-primary font-semibold px-8 shadow-elevated">
            <Link to="/contact">
              Contactează-ne
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>;
}