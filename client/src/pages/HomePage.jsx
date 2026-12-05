import { useEffect, useState } from 'react';
import api from '../api/client';
import SearchBar from '../components/SearchBar';
import BookGrid from '../components/BookGrid';

export default function HomePage() {
  const [data, setData] = useState({ items: [], totalPages: 1, page: 1 });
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
      .catch(() => setError('Could not load the catalog.'))
      .finally(() => setLoading(false));
  }, [search, genreId, page]);

  return (
    <section>
      <h1>Browse the catalog</h1>
      <div className="filters">
        <SearchBar value={search} onChange={(v) => { setPage(1); setSearch(v); }} placeholder="Search by title or author…" />
        <select value={genreId} onChange={(e) => { setPage(1); setGenreId(e.target.value); }}>
          <option value="">All genres</option>
          {genres.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
      </div>
      <BookGrid books={data.items} loading={loading} error={error} />
      {data.totalPages > 1 && (
        <div className="pagination">
          <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</button>
          <span>Page {data.page} of {data.totalPages}</span>
          <button disabled={page >= data.totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
        </div>
      )}
    </section>
  );
}
