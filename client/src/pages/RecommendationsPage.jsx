import { useEffect, useState } from 'react';
import api from '../api/client';
import BookGrid from '../components/BookGrid';
import PageHeader from '../components/PageHeader';

export default function RecommendationsPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get('/recommendations')
      .then((res) => setBooks(res.data))
      .catch(() => setError('We couldn’t load your recommendations.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container py-10 md:py-14">
      <PageHeader
        title="For you"
        subtitle="Picked from the genres in your reading list and borrow history."
      />
      <BookGrid
        books={books}
        loading={loading}
        error={error}
        emptyLabel="Save a few titles or borrow a book, and recommendations will start showing up here."
      />
    </div>
  );
}
