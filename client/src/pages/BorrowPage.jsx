import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';

export default function BorrowPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get('/borrow-requests/mine')
      .then((res) => setRequests(res.data))
      .catch(() => setError('We couldn’t load your borrow requests.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container py-10 md:py-14">
      <PageHeader title="Your borrows" subtitle="Track requests, due dates, and any fines owed." />

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
        </div>
      ) : error ? (
        <p className="rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>
      ) : requests.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed bg-card/50 px-6 py-20 text-center">
          <p className="font-display text-xl font-semibold">No borrows yet</p>
          <p className="max-w-sm text-sm text-muted-foreground">When you request a book from the catalog, it’ll appear here with its status.</p>
          <Button asChild className="mt-2"><Link to="/">Find a book</Link></Button>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Book</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Due</TableHead>
              <TableHead className="text-right">Fine</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium">{r.book.title}</TableCell>
                <TableCell><StatusBadge status={r.status} /></TableCell>
                <TableCell className="text-muted-foreground">
                  {r.dueAt ? new Date(r.dueAt).toLocaleDateString() : '—'}
                </TableCell>
                <TableCell className={`text-right ${r.fineAmount ? 'font-semibold text-destructive' : 'text-muted-foreground'}`}>
                  {r.fineAmount ? `$${r.fineAmount.toFixed(2)}` : '—'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
