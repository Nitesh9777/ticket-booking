import { useEffect, useState } from 'react';

function App() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState('');
  const [tickets, setTickets] = useState(1);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/events')
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
        if (data.length) {
          setSelectedEvent(String(data[0].id));
        }
      })
      .catch(() => setError('Unable to load events right now.'));
  }, []);

  const selected = events.find((event) => event.id === Number(selectedEvent));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!selected) {
      setError('Please choose an event to book.');
      return;
    }

    const ticketCount = Number(tickets);
    if (!Number.isInteger(ticketCount) || ticketCount < 1) {
      setError('Please enter a valid ticket quantity.');
      return;
    }

    if (ticketCount > selected.seats) {
      setError(`Only ${selected.seats} seats remain for this event.`);
      return;
    }

    const response = await fetch('/api/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventId: selected.id, tickets: ticketCount })
    });

    const data = await response.json();
    if (!response.ok) {
      setError(data.error || 'Booking failed.');
      return;
    }

    setEvents((current) =>
      current.map((event) =>
        event.id === selected.id ? { ...event, seats: data.remainingSeats } : event
      )
    );
    setTickets(1);
    setMessage(`${data.message} • ${data.remainingSeats} seats left`);
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Live entertainment • Fast booking</p>
          <h1>Reserve your next unforgettable night.</h1>
          <p className="hero-copy">
            Browse local events, choose the perfect show, and secure your seats in seconds.
          </p>
        </div>
      </header>

      <main className="content">
        <section className="card">
          <h2>Upcoming events</h2>
          <div className="event-list">
            {events.length ? (
              events.map((event) => (
                <article key={event.id} className="event-item">
                  <div>
                    <h3>{event.name}</h3>
                    <p>{event.date}</p>
                  </div>
                  <div className="event-meta">
                    <span>${event.price}</span>
                    <strong>{event.seats} seats</strong>
                  </div>
                </article>
              ))
            ) : (
              <p>Loading events...</p>
            )}
          </div>
        </section>

        <section className="card">
          <h2>Book tickets</h2>
          <form onSubmit={handleSubmit} className="booking-form">
            <label>
              Event
              <select value={selectedEvent} onChange={(e) => setSelectedEvent(e.target.value)}>
                {events.map((event) => (
                  <option key={event.id} value={event.id}>
                    {event.name}
                  </option>
                ))}
              </select>
            </label>

            {selected ? (
              <p className="event-detail">
                {selected.seats} seats remaining • ${selected.price} per ticket
              </p>
            ) : null}

            <label>
              Tickets
              <input
                type="number"
                min="1"
                value={tickets}
                onChange={(e) => setTickets(e.target.value)}
              />
            </label>
            <button type="submit">Book now</button>
          </form>
          {message ? <p className="success">{message}</p> : null}
          {error ? <p className="error">{error}</p> : null}
        </section>
      </main>
    </div>
  );
}

export default App;
