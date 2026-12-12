import { useState } from 'react';

export default function BookingForm({ workshops, onBooked }) {
  const [name, setName] = useState('');
  const [workshopId, setWorkshopId] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, workshopId })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Booking failed');
      } else {
        onBooked(data);
        setSuccess(`Booked ${data.workshopTitle} for ${data.name}`);
        setName('');
        setWorkshopId('');
      }
    } catch {
      setError('Could not reach the server');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="name">
        Your name
        <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label htmlFor="workshop">
        Workshop
        <select id="workshop" value={workshopId} onChange={(e) => setWorkshopId(e.target.value)}>
          <option value="">-- Select a workshop --</option>
          {workshops.map((w) => (
            <option key={w.id} value={w.id}>{w.title}</option>
          ))}
        </select>
      </label>
      <button type="submit" disabled={submitting}>{submitting ? 'Booking...' : 'Book now'}</button>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
    </form>
  );
}
