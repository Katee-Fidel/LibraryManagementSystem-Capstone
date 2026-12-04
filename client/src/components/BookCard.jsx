import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="book-card">
      <div className="book-cover">
        {book.coverUrl ? <img src={book.coverUrl} alt={book.title} /> : <span>{book.title[0]}</span>}
      </div>
      <h3>{book.title}</h3>
      <p className="muted">{book.author}</p>
      {book.genre && <span className="tag">{book.genre.name}</span>}
    </Link>
  );
}
