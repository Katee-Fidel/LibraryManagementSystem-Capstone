import BookCard from './BookCard';

export default function BookGrid({ books, loading, error, emptyLabel }) {
  if (loading) return <p>Loading books…</p>;
  if (error) return <p className="error">{error}</p>;
  if (!books || books.length === 0) return <p className="muted">{emptyLabel ?? 'No books found.'}</p>;
  return (
    <div className="book-grid">
      {books.map((b) => (
        <BookCard key={b.id} book={b} />
      ))}
    </div>
  );
}
