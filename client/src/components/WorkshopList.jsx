export default function WorkshopList({ workshops }) {
  return (
    <ul className="grid">
      {workshops.map((w) => (
        <li key={w.id} className="card">
          <h3>{w.title}</h3>
          <p className="muted">Session: {w.session}</p>
          <p className="muted">Seats: {w.seats}</p>
        </li>
      ))}
    </ul>
  );
}
