import { Link } from 'react-router-dom';
import { Calendar, Clock, User, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Layout from '@/components/layout/Layout';

const blogPosts = [
  {
    id: 1,
    slug: 'cum-alegi-asigurarea-rca-potrivita',
    title: 'Cum Alegi Asigurarea RCA Potrivită pentru Tine',
    excerpt: 'Ghid complet pentru alegerea celei mai bune polițe RCA. Află ce factori influențează prețul și cum poți economisi.',
    category: 'RCA',
    author: 'Echipa Alpha Insurance',
    date: '2024-01-15',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&auto=format&fit=crop&q=60',
  },
  {
    id: 2,
    slug: 'casco-vs-rca-care-este-diferenta',
    title: 'CASCO vs RCA: Care Este Diferența și De Ce Ai Nevoie de Ambele',
    excerpt: 'Înțelege diferențele fundamentale între asigurarea CASCO și RCA și de ce o protecție completă necesită ambele polițe.',
    category: 'CASCO',
    author: 'Echipa Alpha Insurance',
    date: '2024-01-10',
    readTime: '7 min',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&auto=format&fit=crop&q=60',
  },
  {
    id: 3,
    slug: '5-greseli-comune-asigurare-auto',
    title: '5 Greșeli Comune Când Îți Faci Asigurarea Auto',
    excerpt: 'Evită aceste greșeli frecvente pentru a te asigura că ai protecția de care ai nevoie la cel mai bun preț.',
    category: 'Sfaturi',
    author: 'Echipa Alpha Insurance',
    date: '2024-01-05',
    readTime: '4 min',
    image: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=800&auto=format&fit=crop&q=60',
  },
  {
    id: 4,
    slug: 'ce-trebuie-sa-faci-in-caz-de-accident',
    title: 'Ce Trebuie să Faci în Caz de Accident Auto',
    excerpt: 'Pași esențiali de urmat imediat după un accident rutier pentru a-ți proteja drepturile și a facilita despăgubirea.',
    category: 'Urgențe',
    author: 'Echipa Alpha Insurance',
    date: '2023-12-28',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&auto=format&fit=crop&q=60',
  },
  {
    id: 5,
    slug: 'carte-verde-ghid-complet-calatorii',
    title: 'Cartea Verde: Ghid Complet pentru Călătorii în Străinătate',
    excerpt: 'Tot ce trebuie să știi despre asigurarea Carte Verde înainte de a pleca în călătorie cu mașina în afara României.',
    category: 'Carte Verde',
    author: 'Echipa Alpha Insurance',
    date: '2023-12-20',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop&q=60',
  },
  {
    id: 6,
    slug: 'cum-reduci-costul-asigurarii',
    title: 'Cum Poți Reduce Costul Asigurării Auto în 2024',
    excerpt: 'Strategii și sfaturi practice pentru a obține cele mai bune prețuri la asigurarea auto fără a compromite acoperirea.',
    category: 'Economii',
    author: 'Echipa Alpha Insurance',
    date: '2023-12-15',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&auto=format&fit=crop&q=60',
  },
];

const categories = ['Toate', 'RCA', 'CASCO', 'Carte Verde', 'Sfaturi', 'Urgențe', 'Economii'];

export default function Blog() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-hero section-padding">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Blog & Articole
            </h1>
            <p className="text-xl text-primary-foreground/80">
              Sfaturi utile, ghiduri practice și noutăți din lumea asigurărilor auto.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-card border-b border-border">
        <div className="container-wide">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === 'Toate'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          {/* Featured Post */}
          <div className="mb-12">
            <Card className="overflow-hidden border-border hover:shadow-elevated transition-shadow">
              <div className="grid lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto">
                  <img 
                    src={blogPosts[0].image} 
                    alt={blogPosts[0].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium">
                      {blogPosts[0].category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(blogPosts[0].date).toLocaleDateString('ro-RO', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {blogPosts[0].readTime}
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
                    {blogPosts[0].title}
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    {blogPosts[0].excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="h-4 w-4" />
                      {blogPosts[0].author}
                    </div>
                    <Button variant="ghost" className="text-accent hover:text-accent/80">
                      Citește Articolul
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.slice(1).map((post, index) => (
              <Card 
                key={post.id}
                className="overflow-hidden border-border hover:shadow-card transition-shadow animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-48">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-card/90 backdrop-blur text-foreground text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(post.date).toLocaleDateString('ro-RO', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80 p-0 h-auto">
                    Citește mai mult
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Încarcă Mai Multe Articole
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding gradient-hero">
        <div className="container-wide">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
              Abonează-te la Newsletter
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8">
              Primește cele mai noi sfaturi și oferte speciale direct în inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Adresa ta de email"
                className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30"
              />
              <Button className="gradient-gold text-primary font-semibold px-6">
                Abonează-te
              </Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
}
