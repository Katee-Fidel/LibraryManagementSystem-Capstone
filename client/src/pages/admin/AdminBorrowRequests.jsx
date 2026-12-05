import { useEffect, useState } from 'react';
import api from '../../api/client';
import PageHeader from '../../components/PageHeader';
import AdminTabs from '../../components/AdminTabs';
import StatusBadge from '../../components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';

export default function AdminBorrowRequests() {
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const load = () =>
    api.get('/borrow-requests').then((res) => setRequests(res.data)).catch(() => setError('We couldn’t load the requests.'));

  useEffect(() => { load(); }, []);

  const act = async (id, status) => {
    setBusyId(id);
    setError(null);
    try {
      await api.patch(`/borrow-requests/${id}/status`, { status });
      await load();
    } catch (err) {
      setError(err.response?.data?.message ?? 'That action didn’t go through.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="container py-10 md:py-14">
      <PageHeader title="Librarian desk" subtitle="Manage the catalog, borrow requests, and room bookings." />
      <AdminTabs />

      {error && <p className="mb-4 rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>}

      {requests.length === 0 ? (
        <p className="rounded-lg border border-dashed bg-card/50 px-6 py-16 text-center text-sm text-muted-foreground">
          No borrow requests right now.
        </p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patron</TableHead>
              <TableHead>Book</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium">{r.user?.name}</TableCell>
                <TableCell>{r.book.title}</TableCell>
                <TableCell><StatusBadge status={r.status} /></TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2">
                    {r.status === 'REQUESTED' && (
                      <>
                        <Button size="sm" disabled={busyId === r.id} onClick={() => act(r.id, 'APPROVED')}>Approve</Button>
                        <Button size="sm" variant="outline" disabled={busyId === r.id} onClick={() => act(r.id, 'REJECTED')}>Reject</Button>
                      </>
                    )}
                    {r.status === 'APPROVED' && (
                      <Button size="sm" variant="secondary" disabled={busyId === r.id} onClick={() => act(r.id, 'RETURNED')}>
                        Mark returned
                      </Button>
                    )}
                    {(r.status === 'REJECTED' || r.status === 'RETURNED') && (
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
