import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookmarkPlus, BookmarkCheck, BookOpen } from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useReadingList } from '../context/ReadingListContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { spineColor } from '@/lib/utils';

export default function BookDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { add, remove, has, refresh } = useReadingList();
  const [book, setBook] = useState(null);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [working, setWorking] = useState(false);

  useEffect(() => {
    api.get(`/books/${id}`).then((res) => setBook(res.data)).catch(() => setError('We couldn’t find that book.'));
    if (user) refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const requestBorrow = async () => {
    setWorking(true);
    try {
      await api.post('/borrow-requests', { bookId: id });
      setMessage({ kind: 'ok', text: 'Borrow request sent. The librarian will review it shortly.' });
    } catch (e) {
      setMessage({ kind: 'err', text: e.response?.data?.message ?? 'We couldn’t place that request. Try again.' });
    } finally {
      setWorking(false);
    }
  };

  if (error) {
    return (
      <div className="container py-16 text-center">
        <p className="font-display text-2xl font-semibold">{error}</p>
        <Button asChild variant="outline" className="mt-6"><Link to="/"><ArrowLeft /> Back to the catalog</Link></Button>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="container grid gap-10 py-12 md:grid-cols-[320px_1fr]">
        <Skeleton className="aspect-[3/4] w-full max-w-xs rounded-lg" />
        <div className="space-y-4">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    );
  }

  const spine = spineColor(book.genre?.name ?? book.genreId ?? book.title);
  const available = book.availableCopies > 0;
  const saved = has(book.id);

  return (
    <div className="container py-10 md:py-14">
      <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="size-4" /> Catalog
      </Link>

      <div className="grid gap-10 md:grid-cols-[300px_1fr] lg:gap-16">
        <div className="mx-auto w-full max-w-xs md:mx-0">
          <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-lg border shadow-[0_20px_40px_-24px_rgba(21,35,59,0.6)]">
            <span aria-hidden className="absolute inset-y-0 left-0 w-3" style={{ backgroundColor: spine }} />
            {book.coverUrl ? (
              <img src={book.coverUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center pl-3" style={{ backgroundColor: `${spine}14` }}>
                <span className="font-display text-7xl font-semibold" style={{ color: spine }}>{book.title[0]}</span>
              </div>
            )}
          </div>
        </div>

        <div className="max-w-2xl">
          {book.genre && <p className="mb-2 text-sm font-medium text-muted-foreground">{book.genre.name}</p>}
          <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight md:text-5xl">{book.title}</h1>
          <p className="mt-2 text-lg text-muted-foreground">{book.author}</p>

          <div className="mt-5">
            <Badge variant={available ? 'available' : 'out'}>
              {available ? `${book.availableCopies} of ${book.totalCopies ?? book.availableCopies} on the shelf` : 'All copies are out'}
            </Badge>
          </div>

          <p className="mt-6 max-w-prose leading-relaxed text-foreground/90">
            {book.description ?? 'No summary has been added for this title yet.'}
          </p>

          {user ? (
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={requestBorrow} disabled={!available || working}>
                <BookOpen /> {available ? 'Request to borrow' : 'Unavailable'}
              </Button>
              <Button variant="outline" onClick={() => (saved ? remove(book.id) : add(book.id))}>
                {saved ? <><BookmarkCheck /> On your reading list</> : <><BookmarkPlus /> Save to reading list</>}
              </Button>
            </div>
          ) : (
            <div className="mt-8 rounded-lg border bg-secondary/40 p-4 text-sm text-muted-foreground">
              <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link> to borrow this title or add it to your reading list.
            </div>
          )}

          {message && (
            <p
              role="status"
              className={
                message.kind === 'ok'
                  ? 'mt-5 rounded-md bg-primary/10 px-4 py-3 text-sm text-primary'
                  : 'mt-5 rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive'
              }
            >
              {message.text}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
