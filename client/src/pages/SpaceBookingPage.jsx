import { useEffect, useState } from 'react';
import { CalendarClock, Clock } from 'lucide-react';
import api from '../api/client';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';

const fmtTime = (iso) => new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

export default function SpaceBookingPage() {
  const [spaces, setSpaces] = useState([]);
  const [spaceId, setSpaceId] = useState('');
  const [date, setDate] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [existing, setExisting] = useState([]);
  const [message, setMessage] = useState(null);
  const [myBookings, setMyBookings] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const loadMine = () => api.get('/bookings/mine').then((res) => setMyBookings(res.data)).catch(() => {});

  useEffect(() => {
    api.get('/spaces').then((res) => setSpaces(res.data)).catch(() => {});
    loadMine();
  }, []);

  useEffect(() => {
    if (spaceId && date) {
      api.get(`/spaces/${spaceId}/availability`, { params: { date } })
        .then((res) => setExisting(res.data))
        .catch(() => setExisting([]));
    }
  }, [spaceId, date]);

  const submit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setSubmitting(true);
    try {
      await api.post('/bookings', {
        spaceId,
        startTime: new Date(`${date}T${start}:00`).toISOString(),
        endTime: new Date(`${date}T${end}:00`).toISOString(),
      });
      setMessage({ kind: 'ok', text: 'Your room is booked.' });
      loadMine();
    } catch (err) {
      setMessage({ kind: 'err', text: err.response?.data?.message ?? 'That slot couldn’t be booked. Try another time.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-10 md:py-14">
      <PageHeader title="Study spaces" subtitle="Reserve a quiet room. Overlapping times are blocked automatically." />

      <div className="grid gap-8 lg:grid-cols-[400px_1fr]">
        {/* Booking form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Reserve a room</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-4">
              <div className="space-y-1.5">
                <Label>Space</Label>
                <Select value={spaceId} onValueChange={setSpaceId} required>
                  <SelectTrigger><SelectValue placeholder="Choose a space" /></SelectTrigger>
                  <SelectContent>
                    {spaces.map((s) => (
                      <SelectItem key={s.id} value={s.id}>{s.name} · seats {s.capacity}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="date">Date</Label>
                <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="start">From</Label>
                  <Input id="start" type="time" value={start} onChange={(e) => setStart(e.target.value)} required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="end">To</Label>
                  <Input id="end" type="time" value={end} onChange={(e) => setEnd(e.target.value)} required />
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={submitting || !spaceId}>
                {submitting ? 'Booking…' : 'Book this room'}
              </Button>
              {message && (
                <p className={message.kind === 'ok'
                  ? 'rounded-md bg-primary/10 px-3 py-2 text-sm text-primary'
                  : 'rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive'}>
                  {message.text}
                </p>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Availability + my bookings */}
        <div className="space-y-8">
          <section>
            <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold">
              <CalendarClock className="size-5 text-muted-foreground" />
              {spaceId && date ? `Booked on ${new Date(date).toLocaleDateString()}` : 'Availability'}
            </h2>
            {!spaceId || !date ? (
              <p className="rounded-lg border border-dashed bg-card/50 px-4 py-8 text-center text-sm text-muted-foreground">
                Pick a space and date to see which times are already taken.
              </p>
            ) : existing.length === 0 ? (
              <p className="rounded-lg border bg-primary/5 px-4 py-6 text-center text-sm text-primary">The day is wide open.</p>
            ) : (
              <ul className="flex flex-wrap gap-2">
                {existing.map((b) => (
                  <li key={b.id} className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5 text-sm text-muted-foreground">
                    <Clock className="size-3.5" /> {fmtTime(b.startTime)} – {fmtTime(b.endTime)}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-semibold">Your bookings</h2>
            {myBookings.length === 0 ? (
              <p className="rounded-lg border border-dashed bg-card/50 px-4 py-8 text-center text-sm text-muted-foreground">
                You haven’t booked a room yet.
              </p>
            ) : (
              <ul className="divide-y rounded-lg border bg-card">
                {myBookings.map((b) => (
                  <li key={b.id} className="flex items-center justify-between gap-4 p-4">
                    <div>
                      <p className="font-medium">{b.space.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(b.startTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                      </p>
                    </div>
                    <StatusBadge status={b.status} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
