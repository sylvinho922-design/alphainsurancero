import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Calendar, Clock, Phone, Mail, FileText, CheckCircle, AlertCircle, Loader2, LogOut, ChevronRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import Layout from '@/components/layout/Layout';

interface Appointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  preferred_date: string | null;
  preferred_time: string | null;
  message: string | null;
  status: string;
  created_at: string;
}

const statusConfig: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline'; icon: typeof CheckCircle }> = {
  pending: { label: 'În așteptare', variant: 'secondary', icon: AlertCircle },
  confirmed: { label: 'Confirmat', variant: 'default', icon: CheckCircle },
  completed: { label: 'Finalizat', variant: 'outline', icon: CheckCircle },
  cancelled: { label: 'Anulat', variant: 'destructive', icon: AlertCircle },
};

export default function MyAppointments() {
  const navigate = useNavigate();
  const { user, loading: authLoading, signOut } = useAuth();
  const { toast } = useToast();
  
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchAppointments();
    }
  }, [user]);

  const fetchAppointments = async () => {
    try {
      const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      setAppointments(data || []);
    } catch (error) {
      toast({
        title: 'Eroare',
        description: 'Nu s-au putut încărca programările.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Nespecificată';
    return new Date(dateString).toLocaleDateString('ro-RO', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (authLoading || loading) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-accent" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-hero section-padding">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Programările Mele
            </h1>
            <p className="text-xl text-primary-foreground/80 mb-6">
              Vizualizează statusul programărilor tale la Alpha Insurance.
            </p>
            <div className="flex items-center justify-center gap-4">
              <span className="text-primary-foreground/80">{user?.email}</span>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleSignOut}
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Deconectare
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Appointments List */}
      <section className="section-padding bg-background">
        <div className="container-wide max-w-4xl mx-auto">
          {appointments.length === 0 ? (
            <Card className="border-border shadow-card text-center py-12">
              <CardContent>
                <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h2 className="text-2xl font-heading font-semibold text-foreground mb-2">
                  Nu ai programări încă
                </h2>
                <p className="text-muted-foreground mb-6">
                  Solicită o consultație și vom reveni cu confirmarea.
                </p>
                <Button asChild className="gradient-accent">
                  <Link to="/contact">
                    Programează o consultație
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {appointments.map((appointment) => {
                const status = statusConfig[appointment.status] || statusConfig.pending;
                const StatusIcon = status.icon;
                
                return (
                  <Card key={appointment.id} className="border-border shadow-card">
                    <CardHeader className="pb-4">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                          <CardTitle className="text-xl font-heading flex items-center gap-2">
                            <FileText className="h-5 w-5 text-accent" />
                            {appointment.service}
                          </CardTitle>
                          <CardDescription>
                            Cerere din {new Date(appointment.created_at).toLocaleDateString('ro-RO')}
                          </CardDescription>
                        </div>
                        <Badge variant={status.variant} className="self-start sm:self-auto">
                          <StatusIcon className="mr-1 h-3 w-3" />
                          {status.label}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 text-sm">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <span className="text-muted-foreground">Data preferată:</span>
                            <span className="ml-2 text-foreground">{formatDate(appointment.preferred_date)}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <span className="text-muted-foreground">Ora preferată:</span>
                            <span className="ml-2 text-foreground">{appointment.preferred_time || 'Nespecificată'}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <span className="text-muted-foreground">Telefon:</span>
                            <span className="ml-2 text-foreground">{appointment.phone}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <span className="text-muted-foreground">Email:</span>
                            <span className="ml-2 text-foreground">{appointment.email}</span>
                          </div>
                        </div>
                      </div>
                      {appointment.message && (
                        <div className="mt-4 p-4 bg-secondary/50 rounded-lg">
                          <span className="text-sm text-muted-foreground">Mesaj:</span>
                          <p className="text-sm text-foreground mt-1">{appointment.message}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
