import { useEffect, useState } from 'react';
import api from '../../api/client';
import PageHeader from '../../components/PageHeader';
import AdminTabs from '../../components/AdminTabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';

const EMPTY = { title: '', author: '', isbn: '', genreId: '', description: '', totalCopies: 1 };

export default function AdminBooks() {
  const [genres, setGenres] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/genres').then((res) => setGenres(res.data)).catch(() => {});
  }, []);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setSaving(true);
    try {
      await api.post('/books', { ...form, totalCopies: Number(form.totalCopies) });
      setMessage({ kind: 'ok', text: `Added “${form.title}” to the catalog.` });
      setForm(EMPTY);
    } catch (err) {
      setMessage({ kind: 'err', text: err.response?.data?.message ?? 'The book couldn’t be added. Check the fields and try again.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container py-10 md:py-14">
      <PageHeader title="Librarian desk" subtitle="Manage the catalog, borrow requests, and room bookings." />
      <AdminTabs />

      <Card className="max-w-2xl">
        <CardContent className="pt-6">
          <form onSubmit={submit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="title">Title</Label>
                <Input id="title" value={form.title} onChange={update('title')} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="author">Author</Label>
                <Input id="author" value={form.author} onChange={update('author')} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="isbn">ISBN</Label>
                <Input id="isbn" value={form.isbn} onChange={update('isbn')} required />
              </div>
              <div className="space-y-1.5">
                <Label>Genre</Label>
                <Select value={form.genreId} onValueChange={(v) => setForm((f) => ({ ...f, genreId: v }))} required>
                  <SelectTrigger><SelectValue placeholder="Choose a genre" /></SelectTrigger>
                  <SelectContent>
                    {genres.map((g) => <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="copies">Copies</Label>
              <Input id="copies" type="number" min="1" className="w-32" value={form.totalCopies} onChange={update('totalCopies')} required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" value={form.description} onChange={update('description')} placeholder="A short summary for the catalog." />
            </div>
            <div className="flex items-center gap-4">
              <Button type="submit" disabled={saving}>{saving ? 'Adding…' : 'Add to catalog'}</Button>
              {message && (
                <span className={message.kind === 'ok' ? 'text-sm text-primary' : 'text-sm text-destructive'}>{message.text}</span>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
