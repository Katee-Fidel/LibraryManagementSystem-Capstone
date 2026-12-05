import { useEffect, useState } from 'react';
import api from '../../api/client';

const EMPTY = { title: '', author: '', isbn: '', genreId: '', description: '', totalCopies: 1 };

export default function AdminBooks() {
  const [genres, setGenres] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    api.get('/genres').then((res) => setGenres(res.data)).catch(() => {});
  }, []);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setMessage(null);
    try {
      await api.post('/books', { ...form, totalCopies: Number(form.totalCopies) });
      setMessage(`Added "${form.title}".`);
      setForm(EMPTY);
    } catch (err) {
      setMessage(err.response?.data?.message ?? 'Could not add the book.');
    }
  };

  return (
    <section>
      <h1>Admin · Manage catalog</h1>
      <form className="admin-form" onSubmit={submit}>
        <input placeholder="Title" value={form.title} onChange={update('title')} required />
        <input placeholder="Author" value={form.author} onChange={update('author')} required />
        <input placeholder="ISBN" value={form.isbn} onChange={update('isbn')} required />
        <select value={form.genreId} onChange={update('genreId')} required>
          <option value="">Select genre</option>
          {genres.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
        <input type="number" min="1" placeholder="Copies" value={form.totalCopies} onChange={update('totalCopies')} required />
        <textarea placeholder="Description" value={form.description} onChange={update('description')} />
        <button type="submit">Add book</button>
      </form>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
