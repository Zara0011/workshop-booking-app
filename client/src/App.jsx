import { useEffect, useState } from 'react';
import WorkshopList from './components/WorkshopList.jsx';
import BookingForm from './components/BookingForm.jsx';
import BookingList from './components/BookingList.jsx';

export default function App() {
  const [workshops, setWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch('/api/workshops')
      .then((res) => {
        if (!res.ok) throw new Error(`Server error (${res.status})`);
        return res.json();
      })
      .then(setWorkshops)
      .catch((err) => setError(`Could not load workshops: ${err.message}`))
      .finally(() => setLoading(false));

    fetch('/api/bookings')
      .then((res) => (res.ok ? res.json() : []))
      .then(setBookings)
      .catch(() => {});
  }, []);

  function handleBooked(booking) {
    setBookings((prev) => [...prev, booking]);
  }

  return (
    <>
      <header className="site-header">
        <h1>Workshop Booking</h1>
        <nav className="nav">
          <a href="#workshops">Workshops</a>
          <a href="#book">Book</a>
          <a href="#bookings">Bookings</a>
        </nav>
      </header>
      <main>
        <section id="workshops">
          <h2>Available workshops</h2>
          {loading && <p>Loading workshops...</p>}
          {error && <p className="error">{error}</p>}
          {!loading && !error && <WorkshopList workshops={workshops} />}
        </section>
        <section id="book">
          <h2>Book a workshop</h2>
          <BookingForm workshops={workshops} onBooked={handleBooked} />
        </section>
        <section id="bookings">
          <h2>Your bookings</h2>
          <BookingList bookings={bookings} />
        </section>
      </main>
      <footer className="site-footer">
        <p>&copy; 2026 MUST Web Engineering</p>
      </footer>
    </>
  );
}
