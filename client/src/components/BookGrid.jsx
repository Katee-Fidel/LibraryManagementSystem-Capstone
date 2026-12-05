import { SearchX, TriangleAlert } from 'lucide-react';
import BookCard from './BookCard';
import { Skeleton } from '@/components/ui/skeleton';

const GRID = 'grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4';

function Notice({ icon: Icon, title, children }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed bg-card/50 px-6 py-16 text-center">
      <Icon className="size-6 text-muted-foreground" />
      <p className="font-display text-lg font-semibold text-foreground">{title}</p>
      <p className="max-w-sm text-sm text-muted-foreground">{children}</p>
    </div>
  );
}

export default function BookGrid({ books, loading, error, emptyLabel }) {
  if (loading) {
    return (
      <div className={GRID}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-lg border bg-card">
            <Skeleton className="aspect-[3/4] rounded-none" />
            <div className="space-y-2 p-4">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Notice icon={TriangleAlert} title="The catalog didn’t load">
        {error} Check your connection and try again.
      </Notice>
    );
  }

  if (!books || books.length === 0) {
    return (
      <Notice icon={SearchX} title="Nothing on this shelf yet">
        {emptyLabel ?? 'No titles match your search. Try a different author, title, or shelf.'}
      </Notice>
    );
  }

  return (
    <div className={GRID}>
      {books.map((b) => (
        <BookCard key={b.id} book={b} />
      ))}
    </div>
  );
}
