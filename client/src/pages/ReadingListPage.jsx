import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookPlus, X } from 'lucide-react';
import { useReadingList } from '../context/ReadingListContext';
import PageHeader from '../components/PageHeader';
import { Button } from '@/components/ui/button';
import { spineColor } from '@/lib/utils';

export default function ReadingListPage() {
  const { items, refresh, remove } = useReadingList();

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container py-10 md:py-14">
      <PageHeader title="Your reading list" subtitle="Titles you’ve saved to read next." />

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed bg-card/50 px-6 py-20 text-center">
          <BookPlus className="size-7 text-muted-foreground" />
          <p className="font-display text-xl font-semibold">Nothing saved yet</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Browse the catalog and tap “Save to reading list” on any title to keep it here.
          </p>
          <Button asChild className="mt-2"><Link to="/">Browse the catalog</Link></Button>
        </div>
      ) : (
        <ul className="divide-y rounded-lg border bg-card">
          {items.map((i) => {
            const book = i.book;
            const spine = spineColor(book.genre?.name ?? book.genreId ?? book.title);
            return (
              <li key={i.id} className="flex items-center gap-4 p-4">
                <Link to={`/books/${book.id}`} className="relative flex h-16 w-12 shrink-0 items-center justify-center overflow-hidden rounded border">
                  <span aria-hidden className="absolute inset-y-0 left-0 w-1.5" style={{ backgroundColor: spine }} />
                  {book.coverUrl ? (
                    <img src={book.coverUrl} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <span className="pl-1.5 font-display text-xl font-semibold" style={{ color: spine }}>{book.title[0]}</span>
                  )}
                </Link>
                <div className="min-w-0 flex-1">
                  <Link to={`/books/${book.id}`} className="font-display text-lg font-semibold leading-snug hover:text-primary">
                    {book.title}
                  </Link>
                  <p className="text-sm text-muted-foreground">{book.author}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => remove(book.id)} className="text-muted-foreground hover:text-destructive">
                  <X className="size-4" /> Remove
                </Button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
