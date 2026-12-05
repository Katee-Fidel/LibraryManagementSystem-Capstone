import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { spineColor } from '@/lib/utils';

export default function BookCard({ book }) {
  const spine = spineColor(book.genre?.name ?? book.genreId ?? book.title);
  const available = book.availableCopies > 0;

  return (
    <Link
      to={`/books/${book.id}`}
      className="group flex flex-col overflow-hidden rounded-lg border bg-card transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_-18px_rgba(21,35,59,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      {/* Cover with a book-cloth spine down the left edge */}
      <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden">
        <span aria-hidden className="absolute inset-y-0 left-0 w-2" style={{ backgroundColor: spine }} />
        {book.coverUrl ? (
          <img src={book.coverUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center pl-2"
            style={{ backgroundColor: `${spine}14` }}
          >
            <span className="font-display text-5xl font-semibold" style={{ color: spine }}>
              {book.title[0]}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        {book.genre && <span className="text-xs font-medium text-muted-foreground">{book.genre.name}</span>}
        <h3 className="line-clamp-2 font-display text-lg font-semibold leading-snug text-foreground group-hover:text-primary">
          {book.title}
        </h3>
        <p className="text-sm text-muted-foreground">{book.author}</p>
        <div className="mt-2">
          <Badge variant={available ? 'available' : 'out'}>
            {available ? `${book.availableCopies} on shelf` : 'All out'}
          </Badge>
        </div>
      </div>
    </Link>
  );
}
