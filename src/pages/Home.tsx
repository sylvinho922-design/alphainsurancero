import { Link } from 'react-router-dom';
import { Shield, Car, FileCheck, Clock, Users, Award, ChevronRight, Phone, Star, Zap, Camera, TrendingDown, CarFront, FileWarning, Mail, MessageSquare, BadgeCheck, ScanLine } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Layout from '@/components/layout/Layout';
import WhatsAppCTA, { MobileStickyWhatsApp } from '@/components/WhatsAppCTA';
import QRContactCard from '@/components/QRContactCard';
import heroImage from '@/assets/hero-insurance.jpg';
import rcaImage from '@/assets/rca-insurance.jpg';
import cascoImage from '@/assets/casco-insurance.jpg';
import officeImage from '@/assets/office-atmosphere.jpg';
import rentACarImage from '@/assets/rent-a-car.jpg';
import dosareDaunaBg from '@/assets/dosare-dauna-bg.jpg';
import tractariBg from '@/assets/tractari-bg.jpg';
const services = [{
  icon: FileCheck,
  title: 'Asigurare RCA',
  description: 'Asigurarea obligatorie de răspundere civilă auto pentru circulația pe drumurile publice din România.',
  image: rcaImage,
  href: '/servicii#rca'
}, {
  icon: Car,
  title: 'Asigurare CASCO',
  description: 'Protecție completă pentru vehiculul tău împotriva furtului, daunelor și accidentelor.',
  image: cascoImage,
  href: '/servicii#casco'
}, {
  icon: FileWarning,
  title: 'Dosare de Daună & Mașină la Schimb',
  description: 'Gestionăm dosarul de daună complet și îți oferim mașină la schimb GRATUIT.',
  image: dosareDaunaBg,
  href: '/servicii#dosare-dauna'
}, {
  icon: CarFront,
  title: 'Închirieri Auto',
  description: 'Pregătim o flotă modernă pentru nevoile tale de mobilitate. Disponibil în curând!',
  image: rentACarImage,
  href: '/servicii#inchirieri-auto'
}, {
  icon: Clock,
  title: 'Asistență Rutieră & Tractări Auto',
  description: 'Suport 24/7 și tractări auto la cele mai avantajoase prețuri. Intervenție rapidă în zona Onești/Bacău.',
  image: tractariBg,
  href: '/servicii#asistenta'
}];
const benefits = [{
  icon: Zap,
  title: 'Ofertă în 15 minute',
  description: 'Primești oferta direct pe WhatsApp, fără așteptare.'
}, {
  icon: Camera,
  title: 'Fără formulare complicate',
  description: 'Doar trimiți o poză cu talonul și buletinul. Atât!'
}, {
  icon: TrendingDown,
  title: 'Cele mai mici prețuri',
  description: 'Comparăm toate companiile de top: Allianz, Groupama, Omniasig, Asirom, Generali și altele.'
}];
const partners = ['Allianz', 'Groupama', 'Omniasig', 'Asirom', 'Generali', 'Grawe', 'Axeria', 'Hellas Direct', 'Eazy Insurance'];
const stats = [{
  value: '55000+',
  label: 'Clienți Mulțumiți'
}, {
  value: '17+',
  label: 'Ani de Experiență'
}, {
  value: '100000+',
  label: 'Polițe Emise'
}, {
  value: '24/7',
  label: 'Suport Clienți'
}];
const testimonials = [{
  name: 'Cristian M.',
  role: 'Client Dosare Daună',
  content: 'Am avut accident și în 2 ore aveam mașina la schimb gratis. S-au ocupat de tot dosarul de daună. Nota 10!',
  rating: 5
}, {
  name: 'Elena P.',
  role: 'Client Tractări Auto',
  content: 'Cea mai ieftină tractare din zonă. Au ajuns în 20 de minute în Onești. Recomand cu încredere!',
  rating: 5
}, {
  name: 'Andrei V.',
  role: 'Client RCA',
  content: 'Scanarea talonului e genială, am primit oferta RCA pe WhatsApp imediat. Super simplu.',
  rating: 5
}];
export default function Home() {
  return <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{
        backgroundImage: `url(${heroImage})`
      }}>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
        </div>
        
        <div className="container-wide relative z-10 py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground mb-6 animate-fade-in">
              <Shield className="h-4 w-4" />
              <span className="text-sm font-medium">Partenerul tău de încredere pentru asigurări auto</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6 animate-fade-in" style={{
            animationDelay: '0.1s'
          }}>
              Protejăm ceea ce contează pentru tine
            </h1>
            
            <p className="text-xl text-primary-foreground/80 mb-8 animate-fade-in" style={{
            animationDelay: '0.2s'
          }}>Oferim soluții complete de asigurare auto: RCA, CASCO, Dosare de Daună(deschizi dosar de dauna ai masina GRATIS la schimb) Asistență Rutieră si Tractari Auto . Prețuri competitive și servicii rapide de la experți în domeniu.</p>
            
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{
            animationDelay: '0.3s'
          }}>
              <WhatsAppCTA variant="hero" size="lg" className="px-8 animate-bounce-soft" />
              <Button asChild size="lg" className="gradient-accent shadow-elevated hover:shadow-xl animate-bounce-soft" style={{
              animationDelay: '0.3s'
            }}>
                <Link to="/ofertare-rapida">
                  <ScanLine className="mr-2 h-5 w-5" />
                  Calculează RCA prin Foto
                </Link>
              </Button>
            </div>
            <div className="mt-4 animate-fade-in" style={{
            animationDelay: '0.4s'
          }}>
              <Button asChild variant="outline" size="default" className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20 animate-bounce-soft" style={{
              animationDelay: '0.6s'
            }}>
                <a href="tel:+40755365650">
                  <Phone className="mr-2 h-4 w-4" />
                  Sună: 0755 365 650
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section - WhatsApp CRO */}
      <section className="py-12 bg-[#25D366]/5 border-y border-[#25D366]/20">
        <div className="container-wide">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-2">
              De Ce Să Alegi WhatsApp?
            </h2>
            <p className="text-muted-foreground">Cel mai rapid mod de a obține o ofertă de asigurare</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => <div key={benefit.title} className="flex items-start gap-4 p-6 bg-card rounded-xl border border-border hover:border-[#25D366]/50 hover:shadow-card transition-all animate-fade-in" style={{
            animationDelay: `${index * 0.1}s`
          }}>
                <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="h-6 w-6 text-[#25D366]" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </div>)}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-card border-y border-border">
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => <div key={stat.label} className="text-center animate-fade-in" style={{
            animationDelay: `${index * 0.1}s`
          }}>
                <div className="text-3xl md:text-4xl font-heading font-bold text-accent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>)}
          </div>
        </div>
      </section>

      {/* Delivery Visibility */}
      <section className="py-8 bg-accent/5 border-y border-accent/20">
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

      {/* Services Section */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Serviciile Noastre
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Oferim o gamă completă de asigurări auto pentru a vă proteja pe drum și în afara lui.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => <Card key={service.title} className="group overflow-hidden border-border hover:border-accent/50 hover:shadow-card transition-all duration-300 animate-fade-in" style={{
            animationDelay: `${index * 0.1}s`
          }}>
                {service.image && <div className="relative h-48 overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center shadow-lg">
                        <service.icon className="h-6 w-6 text-accent-foreground" />
                      </div>
                    </div>
                  </div>}
                <CardContent className={service.image ? "p-6" : "p-6 pt-8"}>
                  {!service.image && <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center shadow-lg mb-4">
                      <service.icon className="h-6 w-6 text-primary-foreground" />
                    </div>}
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  {service.title === 'Dosare de Daună & Mașină la Schimb' && <div className="mb-4 p-3 rounded-lg bg-accent/10 border border-accent/30">
                      <p className="text-sm font-bold text-accent">
                        🎁 BENEFICIU EXCLUSIV: La deschiderea dosarului de daună prin Alpha, primești MAȘINĂ LA SCHIMB GRATIS pe toată perioada reparației/soluționării.
                      </p>
                    </div>}
                  <Link to={service.href} className="inline-flex items-center text-sm font-medium text-accent hover:text-accent/80 transition-colors">
                    Află mai multe
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>)}
          </div>
        </div>
      </section>

      {/* Trust Badge */}
      <section className="py-6 bg-primary/5 border-y border-primary/10">
        <div className="container-wide">
          <div className="flex items-center justify-center gap-3">
            <BadgeCheck className="h-6 w-6 text-accent" />
            <span className="text-lg font-heading font-semibold text-foreground">Consultant Daune Dedicat 24/7</span>
            <BadgeCheck className="h-6 w-6 text-accent" />
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding bg-secondary/30">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img alt="Birou modern de asigurări Alpha Insurance" className="rounded-2xl shadow-elevated w-full" src={officeImage} />
              <div className="absolute -bottom-6 -right-6 bg-card rounded-xl p-6 shadow-card hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full gradient-accent flex items-center justify-center">
                    <Award className="h-7 w-7 text-accent-foreground" />
                  </div>
                  <div>
                    <div className="text-2xl font-heading font-bold text-foreground">17+ Ani</div>
                    <div className="text-sm text-muted-foreground">de Experiență</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                De ce să alegi Alpha Insurance?
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Suntem o echipă de profesioniști dedicați care oferă servicii de asigurare de înaltă calitate. Din 2009, am ajutat mii de clienți să găsească protecția potrivită pentru vehiculele lor.
              </p>
              
              <ul className="space-y-4 mb-8">
                {['Consultanță personalizată gratuită', 'Prețuri competitive de la mai mulți asigurători', 'Procesare rapidă a polițelor', 'Dosare de daună & mașină la schimb'].map((item, index) => <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-foreground">{item}</span>
                  </li>)}
              </ul>

              <Button asChild className="gradient-hero shadow-lg">
                <Link to="/despre">
                  Află Mai Multe Despre Noi
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Ce Spun Clienții Noștri
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Satisfacția clienților este prioritatea noastră numărul unu.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => <Card key={testimonial.name} className="border-border hover:shadow-card transition-shadow animate-fade-in" style={{
            animationDelay: `${index * 0.1}s`
          }}>
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="h-5 w-5 fill-warning text-warning" />)}
                  </div>
                  <p className="text-muted-foreground mb-6">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-hero flex items-center justify-center">
                      <Users className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>)}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-12 bg-secondary/30 border-y border-border">
        <div className="container-wide">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-2">
              Asigurătorii Noștri Parteneri
            </h2>
            <p className="text-muted-foreground">Comparăm ofertele pentru a-ți oferi cel mai bun preț</p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {partners.map(partner => <div key={partner} className="px-6 py-3 bg-card rounded-xl border border-border shadow-soft hover:shadow-card transition-shadow">
                <span className="text-sm md:text-base font-heading font-semibold text-foreground">{partner}</span>
              </div>)}
          </div>
        </div>
      </section>

      {/* QR Contact Card */}
      <QRContactCard />

      {/* CTA Section */}
      <section className="section-padding gradient-hero">
        <div className="container-wide text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Pregătit să îți Protejezi Vehiculul?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Trimite-ne un mesaj pe WhatsApp și primești oferta în 15 minute. Fără formulare, fără așteptare!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <WhatsAppCTA variant="section" size="lg" className="px-8" />
            <Button asChild variant="outline" size="lg" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/servicii">
                Vezi Toate Serviciile
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Mobile Sticky CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-2 bg-gradient-to-t from-background via-background to-transparent md:hidden">
        <div className="flex gap-2">
          <a href="https://wa.me/40755365650?text=Bună!%20Vreau%20o%20ofertă%20de%20asigurare." target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-sm rounded-xl shadow-elevated animate-pulse-glow-whatsapp transition-all">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
            Ofertă WhatsApp
          </a>
          <Link to="/ofertare-rapida" className="flex-1 flex items-center justify-center gap-2 py-3 gradient-accent text-accent-foreground font-bold text-sm rounded-xl shadow-elevated transition-all">
            <ScanLine className="h-5 w-5" />
            RCA prin Foto
          </Link>
        </div>
      </div>
    </Layout>;
}