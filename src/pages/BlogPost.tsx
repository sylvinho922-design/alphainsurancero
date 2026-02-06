import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Layout from '@/components/layout/Layout';
import WhatsAppCTA from '@/components/WhatsAppCTA';
import { blogPosts } from '@/data/blogPosts';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <Layout>
        <section className="section-padding bg-background">
          <div className="container-narrow text-center">
            <h1 className="text-3xl font-heading font-bold text-foreground mb-4">
              Articolul nu a fost găsit
            </h1>
            <p className="text-muted-foreground mb-8">
              Ne pare rău, dar articolul pe care îl cauți nu există.
            </p>
            <Button asChild>
              <Link to="/blog">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Înapoi la Blog
              </Link>
            </Button>
          </div>
        </section>
      </Layout>
    );
  }

  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[320px] flex items-end overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent" />
        <div className="container-wide relative z-10 pb-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1 text-sm text-primary-foreground/80 hover:text-primary-foreground mb-4 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Înapoi la Blog
          </Link>
          <span className="block mb-3">
            <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium">
              {post.category}
            </span>
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground max-w-3xl">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-primary-foreground/80">
            <span className="flex items-center gap-1">
              <User className="h-4 w-4" />
              {post.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(post.date).toLocaleDateString('ro-RO', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-background">
        <div className="container-narrow">
          <article className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:text-foreground prose-p:text-muted-foreground prose-li:text-muted-foreground prose-strong:text-foreground prose-a:text-accent prose-a:no-underline hover:prose-a:underline">
            {post.content.split('\n').map((line, i) => {
              const trimmed = line.trim();
              if (!trimmed) return null;

              if (trimmed.startsWith('## ')) {
                return (
                  <h2 key={i} className="text-2xl font-heading font-bold text-foreground mt-10 mb-4">
                    {trimmed.replace('## ', '')}
                  </h2>
                );
              }
              if (trimmed.startsWith('### ')) {
                return (
                  <h3 key={i} className="text-xl font-heading font-semibold text-foreground mt-6 mb-3">
                    {trimmed.replace('### ', '')}
                  </h3>
                );
              }
              if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                return (
                  <li key={i} className="text-muted-foreground ml-6 list-disc">
                    {trimmed.replace(/^[-*]\s/, '').split('**').map((part, j) =>
                      j % 2 === 1 ? (
                        <strong key={j} className="text-foreground">{part}</strong>
                      ) : (
                        <span key={j}>{part}</span>
                      )
                    )}
                  </li>
                );
              }
              if (/^\d+\.\s/.test(trimmed)) {
                return (
                  <li key={i} className="text-muted-foreground ml-6 list-decimal">
                    {trimmed.replace(/^\d+\.\s/, '').split('**').map((part, j) =>
                      j % 2 === 1 ? (
                        <strong key={j} className="text-foreground">{part}</strong>
                      ) : (
                        <span key={j}>{part}</span>
                      )
                    )}
                  </li>
                );
              }
              if (trimmed.startsWith('|')) return null; // skip markdown tables for simplicity

              return (
                <p key={i} className="text-muted-foreground mb-4 leading-relaxed">
                  {trimmed.split('**').map((part, j) =>
                    j % 2 === 1 ? (
                      <strong key={j} className="text-foreground">{part}</strong>
                    ) : (
                      <span key={j}>{part}</span>
                    )
                  )}
                </p>
              );
            })}
          </article>

          {/* CTA */}
          <div className="mt-12 p-8 rounded-2xl gradient-hero text-center">
            <h3 className="text-2xl font-heading font-bold text-primary-foreground mb-3">
              Ai nevoie de o ofertă personalizată?
            </h3>
            <p className="text-primary-foreground/80 mb-6">
              Contactează-ne pe WhatsApp și primești oferta în 15 minute!
            </p>
            <WhatsAppCTA variant="section" size="lg" className="px-8" />
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-12 pt-8 border-t border-border">
            {prevPost ? (
              <Link
                to={`/blog/${prevPost.slug}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline max-w-[200px] truncate">{prevPost.title}</span>
                <span className="sm:hidden">Anterior</span>
              </Link>
            ) : <div />}
            {nextPost ? (
              <Link
                to={`/blog/${nextPost.slug}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors text-right"
              >
                <span className="hidden sm:inline max-w-[200px] truncate">{nextPost.title}</span>
                <span className="sm:hidden">Următor</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>
    </Layout>
  );
}
