import { useEffect, useState } from 'react';
import api from '../api/client';
import BookGrid from '../components/BookGrid';

export default function RecommendationsPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get('/recommendations')
      .then((res) => setBooks(res.data))
      .catch(() => setError('Could not load recommendations.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <h1>Recommended for you</h1>
      <p className="muted">Based on the genres in your reading list and borrow history.</p>
      <BookGrid
        books={books}
        loading={loading}
        error={error}
        emptyLabel="Add books to your reading list or borrow a few, and recommendations will appear here."
      />
    </section>
  );
}
