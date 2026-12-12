require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const workshops = [
  { id: 1, title: 'Intro to HTML & CSS', session: '2026-12-20 10:00 AM', seats: 30 },
  { id: 2, title: 'JavaScript Essentials', session: '2026-12-21 02:00 PM', seats: 25 },
  { id: 3, title: 'React for Beginners', session: '2026-12-22 11:00 AM', seats: 20 },
  { id: 4, title: 'Git & GitHub Basics', session: '2026-12-23 01:00 PM', seats: 40 }
];
const bookings = [];
let nextBookingId = 1;

app.get('/api/workshops', (req, res) => {
  res.json(workshops);
});

//BOOKINGS_PLACEHOLDER

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
