import { useEffect, useState } from 'react';
import api from '../../api/client';

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState(null);

  const load = () => api.get('/bookings').then((res) => setBookings(res.data)).catch(() => setError('Could not load bookings.'));

  useEffect(() => { load(); }, []);

  const cancel = async (id) => {
    try {
      await api.delete(`/bookings/${id}`);
      load();
    } catch (err) {
      setError(err.response?.data?.message ?? 'Could not cancel.');
    }
  };

  return (
    <section>
      <h1>Admin · Space bookings</h1>
      {error && <p className="error">{error}</p>}
      <table className="data-table">
        <thead>
          <tr><th>Space</th><th>Patron</th><th>When</th><th>Status</th><th></th></tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td>{b.space.name}</td>
              <td>{b.user?.name}</td>
              <td>{new Date(b.startTime).toLocaleString()} – {new Date(b.endTime).toLocaleTimeString()}</td>
              <td><span className={`badge ${b.status.toLowerCase()}`}>{b.status}</span></td>
              <td>{b.status === 'CONFIRMED' && <button onClick={() => cancel(b.id)}>Cancel</button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
