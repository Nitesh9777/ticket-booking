import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const events = [
  { id: 1, name: 'Sunset Jazz Night', date: '2026-08-15', price: 45, seats: 120 },
  { id: 2, name: 'City Light Comedy Show', date: '2026-08-22', price: 30, seats: 80 },
  { id: 3, name: 'Riverfront Film Festival', date: '2026-08-29', price: 25, seats: 60 }
];

app.get('/api/events', (req, res) => {
  res.json(events);
});

app.post('/api/book', (req, res) => {
  const { eventId, tickets } = req.body;
  const event = events.find((item) => item.id === Number(eventId));

  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }

  if (!Number.isInteger(tickets) || tickets < 1) {
    return res.status(400).json({ error: 'Tickets must be a positive integer' });
  }

  if (event.seats < tickets) {
    return res.status(400).json({ error: 'Not enough seats available' });
  }

  event.seats -= tickets;
  return res.json({
    success: true,
    message: `${tickets} ticket(s) booked successfully`,
    remainingSeats: event.seats,
    eventName: event.name
  });
});

app.listen(4000, () => {
  console.log('Backend listening on port 4000');
});

export { app };
