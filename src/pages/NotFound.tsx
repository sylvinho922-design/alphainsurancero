import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    if (import.meta.env.DEV) console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="max-w-2xl mx-auto text-center">
            <div className="text-8xl font-heading font-bold text-accent mb-6">404</div>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Pagină Negăsită
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Ne pare rău, dar pagina pe care o căutați nu există sau a fost mutată.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="gradient-hero">
                <Link to="/">
                  <Home className="mr-2 h-5 w-5" />
                  Înapoi Acasă
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/contact">
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Contactează-ne
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
