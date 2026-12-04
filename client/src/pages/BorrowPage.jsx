import { useEffect, useState } from 'react';
import api from '../api/client';

const STATUS_LABEL = {
  REQUESTED: 'Requested',
  APPROVED: 'Borrowed',
  REJECTED: 'Rejected',
  RETURNED: 'Returned',
};

export default function BorrowPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get('/borrow-requests/mine')
      .then((res) => setRequests(res.data))
      .catch(() => setError('Could not load your borrow requests.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading…</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <h1>My borrow requests</h1>
      {requests.length === 0 ? (
        <p className="muted">You have not requested any books yet.</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr><th>Book</th><th>Status</th><th>Due</th><th>Fine</th></tr>
          </thead>
          <tbody>
            {requests.map((r) => (
              <tr key={r.id}>
                <td>{r.book.title}</td>
                <td><span className={`badge ${r.status.toLowerCase()}`}>{STATUS_LABEL[r.status]}</span></td>
                <td>{r.dueAt ? new Date(r.dueAt).toLocaleDateString() : '—'}</td>
                <td>{r.fineAmount ? `$${r.fineAmount.toFixed(2)}` : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
