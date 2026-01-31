import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Shield, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';

const navigation = [{
  name: 'Acasă',
  href: '/'
}, {
  name: 'Despre Noi',
  href: '/despre'
}, {
  name: 'Servicii',
  href: '/servicii'
}, {
  name: 'Blog',
  href: '/blog'
}, {
  name: 'FAQ',
  href: '/faq'
}, {
  name: 'Contact',
  href: '/contact'
}];
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    setMobileMenuOpen(false);
  };

  return <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      {/* Top bar */}
      <div className="gradient-hero">
        <div className="container-wide">
          <div className="flex items-center justify-between py-2 text-sm text-primary-foreground/90">
            <div className="hidden sm:flex items-center gap-6">
              <a href="tel:+40700000000" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
                <Phone className="h-4 w-4" />
                <span>0755365650</span>
              </a>
              <a href="mailto:contact@alpha-insurance.ro" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
                <Mail className="h-4 w-4" />
                <span>officeautototalplus@gmail.com</span>
              </a>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span>Luni - Vineri: 09:00 - 18:00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container-wide" aria-label="Global">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl gradient-hero shadow-lg">
              <Shield className="h-7 w-7 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-heading font-bold text-primary">ALPHA INSURANCE</span>
              <span className="text-xs text-muted-foreground">Asigurări Auto de Încredere</span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map(item => <Link key={item.name} to={item.href} className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-colors", location.pathname === item.href ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary")}>
                {item.name}
              </Link>)}
          </div>

          {/* CTA Button & Auth */}
          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <>
                <Button asChild variant="outline" size="sm">
                  <Link to="/programarile-mele">
                    <User className="mr-2 h-4 w-4" />
                    Programările mele
                  </Link>
                </Button>
                <Button variant="ghost" size="sm" onClick={handleSignOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Ieșire
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="outline" size="sm">
                  <Link to="/auth">
                    <User className="mr-2 h-4 w-4" />
                    Contul meu
                  </Link>
                </Button>
                <Button asChild className="gradient-accent shadow-lg hover:shadow-xl transition-shadow">
                  <Link to="/contact">Solicită Ofertă</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button type="button" className="lg:hidden p-2 rounded-lg hover:bg-secondary" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <span className="sr-only">Deschide meniul</span>
            {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && <div className="lg:hidden pb-4 animate-fade-in">
            <div className="flex flex-col gap-1">
              {navigation.map(item => <Link key={item.name} to={item.href} className={cn("px-4 py-3 text-sm font-medium rounded-lg transition-colors", location.pathname === item.href ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary")} onClick={() => setMobileMenuOpen(false)}>
                  {item.name}
                </Link>)}
              {user ? (
                <>
                  <Button asChild variant="outline" className="mt-2">
                    <Link to="/programarile-mele" onClick={() => setMobileMenuOpen(false)}>
                      <User className="mr-2 h-4 w-4" />
                      Programările mele
                    </Link>
                  </Button>
                  <Button variant="ghost" className="mt-2" onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Ieșire
                  </Button>
                </>
              ) : (
                <>
                  <Button asChild variant="outline" className="mt-2">
                    <Link to="/auth" onClick={() => setMobileMenuOpen(false)}>
                      <User className="mr-2 h-4 w-4" />
                      Contul meu
                    </Link>
                  </Button>
                  <Button asChild className="mt-2 gradient-accent">
                    <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                      Solicită Ofertă
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>}
      </nav>
    </header>;
}