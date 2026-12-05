import { useEffect, useState } from 'react';
import api from '../api/client';

export default function SpaceBookingPage() {
  const [spaces, setSpaces] = useState([]);
  const [spaceId, setSpaceId] = useState('');
  const [date, setDate] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [existing, setExisting] = useState([]);
  const [message, setMessage] = useState(null);
  const [myBookings, setMyBookings] = useState([]);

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
    try {
      await api.post('/bookings', {
        spaceId,
        startTime: new Date(`${date}T${start}:00`).toISOString(),
        endTime: new Date(`${date}T${end}:00`).toISOString(),
      });
      setMessage('Booking confirmed.');
      loadMine();
    } catch (err) {
      setMessage(err.response?.data?.message ?? 'Could not book this slot.');
    }
  };

  return (
    <section>
      <h1>Book a study space</h1>
      <form className="booking-form" onSubmit={submit}>
        <label>Space
          <select value={spaceId} onChange={(e) => setSpaceId(e.target.value)} required>
            <option value="">Select a space</option>
            {spaces.map((s) => <option key={s.id} value={s.id}>{s.name} (seats {s.capacity})</option>)}
          </select>
        </label>
        <label>Date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></label>
        <label>Start<input type="time" value={start} onChange={(e) => setStart(e.target.value)} required /></label>
        <label>End<input type="time" value={end} onChange={(e) => setEnd(e.target.value)} required /></label>
        <button type="submit">Book</button>
      </form>
      {message && <p className="message">{message}</p>}

      {spaceId && date && (
        <div>
          <h2>Already booked on {date}</h2>
          {existing.length === 0 ? <p className="muted">No bookings yet — the day is open.</p> : (
            <ul className="plain-list">
              {existing.map((b) => (
                <li key={b.id}>
                  {new Date(b.startTime).toLocaleTimeString()} – {new Date(b.endTime).toLocaleTimeString()}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <h2>My bookings</h2>
      {myBookings.length === 0 ? <p className="muted">You have no bookings.</p> : (
        <ul className="plain-list">
          {myBookings.map((b) => (
            <li key={b.id}>
              {b.space.name}: {new Date(b.startTime).toLocaleString()} ({b.status})
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
