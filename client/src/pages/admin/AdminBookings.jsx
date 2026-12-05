import { useEffect, useState } from 'react';
import api from '../../api/client';
import PageHeader from '../../components/PageHeader';
import AdminTabs from '../../components/AdminTabs';
import StatusBadge from '../../components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';

const fmtRange = (start, end) =>
  `${new Date(start).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })} – ${new Date(end).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`;

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const load = () =>
    api.get('/bookings').then((res) => setBookings(res.data)).catch(() => setError('We couldn’t load the bookings.'));

  useEffect(() => { load(); }, []);

  const cancel = async (id) => {
    setBusyId(id);
    setError(null);
    try {
      await api.delete(`/bookings/${id}`);
      await load();
    } catch (err) {
      setError(err.response?.data?.message ?? 'The booking couldn’t be cancelled.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="container py-10 md:py-14">
      <PageHeader title="Librarian desk" subtitle="Manage the catalog, borrow requests, and room bookings." />
      <AdminTabs />

      {error && <p className="mb-4 rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>}

      {bookings.length === 0 ? (
        <p className="rounded-lg border border-dashed bg-card/50 px-6 py-16 text-center text-sm text-muted-foreground">
          No room bookings yet.
        </p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Space</TableHead>
              <TableHead>Patron</TableHead>
              <TableHead>When</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.map((b) => (
              <TableRow key={b.id}>
                <TableCell className="font-medium">{b.space.name}</TableCell>
                <TableCell>{b.user?.name}</TableCell>
                <TableCell className="text-muted-foreground">{fmtRange(b.startTime, b.endTime)}</TableCell>
                <TableCell><StatusBadge status={b.status} /></TableCell>
                <TableCell>
                  <div className="flex justify-end">
                    {b.status === 'CONFIRMED' ? (
                      <Button size="sm" variant="outline" disabled={busyId === b.id} onClick={() => cancel(b.id)}
                        className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                        Cancel
                      </Button>
                    ) : (
                      <span className="text-sm text-muted-foreground">—</span>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
