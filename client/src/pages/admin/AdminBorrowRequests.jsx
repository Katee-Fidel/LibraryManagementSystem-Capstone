import { useEffect, useState } from 'react';
import api from '../../api/client';

export default function AdminBorrowRequests() {
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState(null);

  const load = () => api.get('/borrow-requests').then((res) => setRequests(res.data)).catch(() => setError('Could not load requests.'));

  useEffect(() => { load(); }, []);

  const act = async (id, status) => {
    try {
      await api.patch(`/borrow-requests/${id}/status`, { status });
      load();
    } catch (err) {
      setError(err.response?.data?.message ?? 'Action failed.');
    }
  };

  return (
    <section>
      <h1>Admin · Borrow requests</h1>
      {error && <p className="error">{error}</p>}
      <table className="data-table">
        <thead>
          <tr><th>Patron</th><th>Book</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {requests.map((r) => (
            <tr key={r.id}>
              <td>{r.user?.name}</td>
              <td>{r.book.title}</td>
              <td><span className={`badge ${r.status.toLowerCase()}`}>{r.status}</span></td>
              <td>
                {r.status === 'REQUESTED' && (
                  <>
                    <button onClick={() => act(r.id, 'APPROVED')}>Approve</button>
                    <button onClick={() => act(r.id, 'REJECTED')}>Reject</button>
                  </>
                )}
                {r.status === 'APPROVED' && <button onClick={() => act(r.id, 'RETURNED')}>Mark returned</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
