import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useReadingList } from '../context/ReadingListContext';

export default function BookDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { add, remove, has, refresh } = useReadingList();
  const [book, setBook] = useState(null);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    api.get(`/books/${id}`).then((res) => setBook(res.data)).catch(() => setError('Book not found.'));
    if (user) refresh();
  }, [id]);

  const requestBorrow = async () => {
    try {
      await api.post('/borrow-requests', { bookId: id });
      setMessage('Borrow request submitted.');
    } catch (e) {
      setMessage(e.response?.data?.message ?? 'Could not request this book.');
    }
  };

  if (error) return <p className="error">{error}</p>;
  if (!book) return <p>Loading…</p>;

  const saved = has(book.id);

  return (
    <article className="book-detail">
      <div className="book-cover large">
        {book.coverUrl ? <img src={book.coverUrl} alt={book.title} /> : <span>{book.title[0]}</span>}
      </div>
      <div>
        <h1>{book.title}</h1>
        <p className="muted">by {book.author}</p>
        {book.genre && <span className="tag">{book.genre.name}</span>}
        <p>{book.description ?? 'No description available.'}</p>
        <p className={book.availableCopies > 0 ? 'available' : 'unavailable'}>
          {book.availableCopies > 0 ? `${book.availableCopies} available` : 'Currently unavailable'}
        </p>
        {user && (
          <div className="actions">
            <button onClick={() => (saved ? remove(book.id) : add(book.id))}>
              {saved ? 'Remove from reading list' : 'Add to reading list'}
            </button>
            <button disabled={book.availableCopies < 1} onClick={requestBorrow}>
              Request to borrow
            </button>
          </div>
        )}
        {message && <p className="message">{message}</p>}
      </div>
    </article>
  );
}
