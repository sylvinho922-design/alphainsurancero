import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchResult {
  label: string;
  path: string;
  description: string;
}

const SEARCH_MAP: { keywords: string[]; result: SearchResult }[] = [
  {
    keywords: ['rca', 'raspundere civila', 'obligatorie', 'carte verde'],
    result: { label: 'Asigurare RCA', path: '/servicii#rca', description: 'Răspundere Civilă Auto' },
  },
  {
    keywords: ['casco', 'protectie completa', 'furt', 'daune totale'],
    result: { label: 'Asigurare CASCO', path: '/servicii#casco', description: 'Protecție Completă' },
  },
  {
    keywords: ['dosare', 'dauna', 'accident', 'masina la schimb', 'constatare'],
    result: { label: 'Dosare de Daună', path: '/servicii#dosare-dauna', description: 'Mașină la schimb GRATUIT' },
  },
  {
    keywords: ['inchirieri', 'rent', 'flota', 'inchiriere auto'],
    result: { label: 'Închirieri Auto', path: '/servicii#inchirieri-auto', description: 'Mobilitate Modernă' },
  },
  {
    keywords: ['tractari', 'asistenta rutiera', 'pana', 'remorcare', 'tractare'],
    result: { label: 'Asistență Rutieră & Tractări', path: '/servicii#asistenta', description: 'Suport 24/7' },
  },
  {
    keywords: ['contact', 'telefon', 'email', 'programare', 'adresa'],
    result: { label: 'Contact', path: '/contact', description: 'Contactează-ne' },
  },
  {
    keywords: ['despre', 'echipa', 'cine suntem', 'experienta'],
    result: { label: 'Despre Noi', path: '/despre', description: 'Află mai multe despre noi' },
  },
  {
    keywords: ['faq', 'intrebari', 'raspunsuri', 'ajutor'],
    result: { label: 'Întrebări Frecvente', path: '/faq', description: 'FAQ' },
  },
  {
    keywords: ['blog', 'articole', 'sfaturi', 'noutati'],
    result: { label: 'Blog', path: '/blog', description: 'Articole și sfaturi utile' },
  },
  {
    keywords: ['oferta', 'pret', 'tarif', 'cost', 'ofertare rapida'],
    result: { label: 'Ofertare Rapidă', path: '/ofertare-rapida', description: 'Solicită o ofertă rapidă' },
  },
];

function fuzzyMatch(query: string, keywords: string[]): boolean {
  const q = query.toLowerCase().trim();
  if (!q) return false;
  return keywords.some((kw) => kw.includes(q) || q.includes(kw));
}

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = query.trim()
    ? SEARCH_MAP.filter((entry) => fuzzyMatch(query, entry.keywords)).map((e) => e.result)
    : [];

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleSelect(result: SearchResult) {
    setQuery('');
    setOpen(false);
    navigate(result.path);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      handleSelect(results[selectedIndex]);
    } else if (e.key === 'Escape') {
      setOpen(false);
      inputRef.current?.blur();
    }
  }

  return (
    <div ref={wrapperRef} className="relative">
      <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 focus-within:ring-2 focus-within:ring-ring">
        <Search className="h-4 w-4 text-muted-foreground shrink-0" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Caută servicii..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          className="bg-transparent text-sm outline-none placeholder:text-muted-foreground w-full min-w-[140px]"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {open && query.trim() && (
        <div className="absolute top-full left-0 right-0 mt-1 z-50 rounded-lg border border-border bg-popover shadow-lg overflow-hidden">
          {results.length > 0 ? (
            <ul className="py-1">
              {results.map((result, i) => (
                <li key={result.path}>
                  <button
                    type="button"
                    onClick={() => handleSelect(result)}
                    className={cn(
                      'w-full text-left px-4 py-2.5 text-sm transition-colors',
                      i === selectedIndex
                        ? 'bg-accent text-accent-foreground'
                        : 'text-foreground hover:bg-accent/50'
                    )}
                  >
                    <span className="font-medium">{result.label}</span>
                    <span className="ml-2 text-muted-foreground text-xs">{result.description}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-3 text-sm text-muted-foreground">
              Niciun rezultat pentru „{query}"
            </div>
          )}
        </div>
      )}
    </div>
  );
}
