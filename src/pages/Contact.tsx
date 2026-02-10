import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, Calendar, CheckCircle, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { generateRefCode } from '@/lib/refCode';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Checkbox } from '@/components/ui/checkbox';
import Layout from '@/components/layout/Layout';
import WhatsAppCTA from '@/components/WhatsAppCTA';
const contactInfo = [{
  icon: Phone,
  title: 'Telefon',
  details: ['+40 755 365 650'],
  action: 'tel:+40755365650'
}, {
  icon: Mail,
  title: 'Email',
  details: ['officeautototalplus@gmail.com', 'officeautototalplus@gmail.com'],
  action: 'mailto:officeautototalplus@gmail.com'
}, {
  icon: MapPin,
  title: 'Adresă',
  details: ['Strada Radu Rosetti, Nr. 4', 'Onești, Jud. Bacău', 'România'],
  action: 'https://www.google.com/maps/dir/?api=1&destination=Strada+Radu+Rosetti+4+Onesti+Romania'
}, {
  icon: Clock,
  title: 'Program',
  details: ['Luni - Vineri: 09:00 - 18:00', 'Sâmbătă: 10:00 - 14:00', 'Duminică: Închis']
}];
const serviceOptions = ['Asigurare RCA', 'Asigurare CASCO', 'Dosare de Daună', 'Închirieri Auto', 'Asistență Rutieră', 'Consultanță Generală', 'Altele'];
export default function Contact() {
  const {
    toast
  } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    preferredDate: '',
    preferredTime: '',
    message: '',
    website: '' // Honeypot field - should remain empty
  });


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleServiceChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      service: value
    }));
  };
  const handleTimeChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      preferredTime: value
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check
    if (formData.website) return;

    setIsSubmitting(true);
    const refCode = generateRefCode();
    try {
      const { data, error } = await supabase.functions.invoke('send-lead', {
        body: {
          type: 'contact',
          refCode,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          preferredDate: formData.preferredDate,
          preferredTime: formData.preferredTime,
          message: formData.message,
        },
      });
      if (error) throw error;

      setFormSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        preferredDate: '',
        preferredTime: '',
        message: '',
        website: ''
      });
      toast({
        title: 'Cererea a fost trimisă cu succes!',
        description: 'Te contactăm imediat.'
      });
    } catch (error) {
      if (import.meta.env.DEV) console.error('Form submission error:', error);
      toast({
        title: 'Eroare',
        description: 'A apărut o eroare la trimiterea cererii. Vă rugăm să încercați din nou.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  return <Layout>
      {/* Hero Section */}
      <section className="gradient-hero section-padding">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Contactează-ne
            </h1>
            <p className="text-xl text-primary-foreground/80">
              Suntem aici să te ajutăm. Programează o consultație sau trimite-ne un mesaj.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-card border-b border-border">
        <div className="container-wide">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => <Card key={info.title} className="border-border hover:shadow-card transition-shadow animate-fade-in" style={{
            animationDelay: `${index * 0.1}s`
          }}>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center mx-auto mb-4">
                    <info.icon className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-2">{info.title}</h3>
                  {info.details.map((detail, i) => <p key={i} className="text-sm text-muted-foreground">
                      {info.action && i === 0 ? <a href={info.action} className="hover:text-accent transition-colors" {...(info.action.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{detail}
                        </a> : detail}
                    </p>)}
                </CardContent>
              </Card>)}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="section-padding bg-background">
        <div className="container-wide px-5 md:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Appointment Form */}
            <div>
              <Card className="border-border shadow-card">
                <CardHeader className="text-left">
                  <div className="flex items-start gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg gradient-hero flex items-center justify-center flex-shrink-0">
                      <Calendar className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-2xl font-heading text-left">Programează o Consultație</CardTitle>
                  </div>
                  <CardDescription className="text-left">
                    Completează formularul de mai jos și te vom contacta pentru a confirma programarea.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {formSubmitted ? <div className="text-center py-8 animate-fade-in">
                      <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="h-8 w-8 text-success" />
                      </div>
                      <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                        Mulțumim pentru mesaj!
                      </h3>
                      <p className="text-muted-foreground mb-6">
                        Am primit cererea ta și te vom contacta în curând pentru confirmare.
                      </p>
                      <Button onClick={() => setFormSubmitted(false)} variant="outline">
                        Trimite alt mesaj
                      </Button>
                    </div> : <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Nume complet *</Label>
                          <Input id="name" name="name" placeholder="Ion Popescu" value={formData.name} onChange={handleChange} required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Telefon *</Label>
                          <Input id="phone" name="phone" type="tel" placeholder="+40 7XX XXX XXX" value={formData.phone} onChange={handleChange} required />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input id="email" name="email" type="email" placeholder="email@exemplu.ro" value={formData.email} onChange={handleChange} required />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="service">Serviciu dorit *</Label>
                        <Select onValueChange={handleServiceChange} required>
                          <SelectTrigger>
                            <SelectValue placeholder="Selectează serviciul" />
                          </SelectTrigger>
                          <SelectContent>
                            {serviceOptions.map(option => <SelectItem key={option} value={option}>
                                {option}
                              </SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="preferredDate">Data preferată</Label>
                          <Input id="preferredDate" name="preferredDate" type="date" value={formData.preferredDate} onChange={handleChange} min={new Date().toISOString().split('T')[0]} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="preferredTime">Ora preferată</Label>
                          <Select onValueChange={handleTimeChange} value={formData.preferredTime}>
                            <SelectTrigger>
                              <SelectValue placeholder="Selectează ora" />
                            </SelectTrigger>
                            <SelectContent>
                              {['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'].map(time => <SelectItem key={time} value={time}>
                                  {time}
                                </SelectItem>)}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Mesaj (opțional)</Label>
                        <Textarea id="message" name="message" placeholder="Detalii suplimentare despre cererea ta..." value={formData.message} onChange={handleChange} rows={4} maxLength={1000} />
                      </div>

                      <div className="absolute -left-[9999px] opacity-0 h-0 overflow-hidden" aria-hidden="true">
                        <Label htmlFor="website">Website</Label>
                        <Input id="website" name="website" type="text" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
                      </div>

                      <div className="flex items-start gap-3">
                        <Checkbox
                          id="gdpr-consent"
                          checked={gdprAccepted}
                          onCheckedChange={(checked) => setGdprAccepted(checked === true)}
                          className="mt-0.5"
                        />
                        <label htmlFor="gdpr-consent" className="text-xs text-muted-foreground leading-relaxed cursor-pointer">
                          Sunt de acord cu prelucrarea datelor mele personale conform{' '}
                          <Link to="/confidentialitate" className="text-accent hover:underline font-medium">
                            Politicii de Confidențialitate
                          </Link>.
                        </label>
                      </div>

                      <Button type="submit" className="w-full gradient-accent shadow-lg" disabled={isSubmitting || !gdprAccepted}>
                        {isSubmitting ? <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Se trimite...
                          </> : <>
                            <Send className="mr-2 h-5 w-5" />
                            Trimite Cererea
                          </>}
                      </Button>

                      <p className="text-xs text-muted-foreground text-center">
                        Prin trimiterea acestui formular, sunteți de acord cu{' '}
                        <Link to="/confidentialitate" className="text-accent hover:underline">
                          Politica de Confidențialitate
                        </Link>
                        .
                      </p>
                    </form>}
                </CardContent>
              </Card>
            </div>

            {/* Google Maps */}
            <div>
              <Card className="border-border shadow-card h-full">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg gradient-hero flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-2xl font-heading">Locația Noastră</CardTitle>
                  </div>
                   <CardDescription>
                    Ne găsiți pe Strada Radu Rosetti, Nr. 4, Onești. Vizitați-ne pentru consultanță personalizată.
                   </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="aspect-square lg:aspect-auto lg:h-[500px] w-full rounded-b-lg overflow-hidden">
                    <iframe 
                      src="https://maps.google.com/maps?q=Strada+Radu+Rosetti+4,+Onesti,+Bacau,+Romania&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade" 
                      title="Alpha Insurance Location - Onești, Bacău" 
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact CTA */}
      <section className="section-padding gradient-hero">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
              Cel Mai Rapid Mod de a Obține o Ofertă
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8">
              Trimite-ne un mesaj pe WhatsApp și primești oferta în 15 minute. Fără formulare, fără așteptare!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <WhatsAppCTA variant="contact" size="lg" className="px-8" />
              <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <a href="tel:+40755365650">
                  <Phone className="mr-2 h-5 w-5" />
                  Sună: 0755 365 650
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>;
}