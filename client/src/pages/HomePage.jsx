import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../api/client';
import SearchBar from '../components/SearchBar';
import BookGrid from '../components/BookGrid';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function HomePage() {
  const [data, setData] = useState({ items: [], total: 0, totalPages: 1, page: 1 });
  const [genres, setGenres] = useState([]);
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get('/genres').then((res) => setGenres(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    api
      .get('/books', { params: { search, genreId: genreId || undefined, page } })
      .then((res) => setData(res.data))
      .catch(() => setError('The catalog didn’t load.'))
      .finally(() => setLoading(false));
  }, [search, genreId, page]);

  const selectShelf = (id) => {
    setPage(1);
    setGenreId(id);
  };

  return (
    <div>
      {/* Hero: the search is the main event */}
      <section className="border-b bg-gradient-to-b from-secondary/50 to-background">
        <div className="container py-14 md:py-20">
          <p className="mb-3 text-sm font-medium text-primary">Open to the public · {data.total || '—'} titles</p>
          <h1 className="max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-6xl">
            What do you want to read next?
          </h1>
          <p className="mt-4 max-w-xl text-base text-muted-foreground">
            Search the shelves, borrow a title, or reserve a quiet room to read it in.
          </p>
          <div className="mt-7 max-w-xl">
            <SearchBar
              value={search}
              onChange={(v) => { setPage(1); setSearch(v); }}
              placeholder="Search by title or author…"
              large
            />
          </div>
        </div>
      </section>

      <section className="container py-10">
        {/* Shelves */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-display text-lg font-semibold text-foreground">Shelves</span>
          <ShelfChip active={!genreId} onClick={() => selectShelf('')}>All</ShelfChip>
          {genres.map((g) => (
            <ShelfChip key={g.id} active={genreId === g.id} onClick={() => selectShelf(g.id)}>
              {g.name}
            </ShelfChip>
          ))}
        </div>

        <BookGrid books={data.items} loading={loading} error={error} />

        {data.totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
              <ChevronLeft /> Previous
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {data.page} of {data.totalPages}
            </span>
            <Button variant="outline" size="sm" disabled={page >= data.totalPages} onClick={() => setPage((p) => p + 1)}>
              Next <ChevronRight />
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}

function ShelfChip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground',
      )}
    >
      {children}
    </button>
  );
}
