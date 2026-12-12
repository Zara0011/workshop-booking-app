export default function BookingList({ bookings }) {
  if (bookings.length === 0) return <p>No bookings yet.</p>;
  return (
    <ul className="booking-list">
      {bookings.map((b) => (
        <li key={b.id} className="booking-item">
          <strong>{b.name}</strong>
          <span>{b.workshopTitle}</span>
        </li>
      ))}
    </ul>
  );
}
