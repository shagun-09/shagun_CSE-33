const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let registrations = [
  {
    id: 501,
    participantName: 'Riya Sharma',
    eventName: 'Tech Fest',
    department: 'CSE',
    ticketCount: 2,
    paymentStatus: 'Paid',
  },
  {
    id: 502,
    participantName: 'Arjun Mehta',
    eventName: 'Code Sprint',
    department: 'IT',
    ticketCount: 1,
    paymentStatus: 'Pending',
  },
  {
    id: 503,
    participantName: 'Neha Verma',
    eventName: 'Tech Fest',
    department: 'ECE',
    ticketCount: 3,
    paymentStatus: 'Paid',
  },
];

let nextId = 504;

function validateRegistration(body) {
  const { participantName, eventName, department, ticketCount, paymentStatus } = body || {};

  if (typeof participantName !== 'string' || participantName.trim() === '') {
    return 'participantName is required and must be a non-empty string';
  }
  if (typeof eventName !== 'string' || eventName.trim() === '') {
    return 'eventName is required and must be a non-empty string';
  }
  if (typeof department !== 'string' || department.trim() === '') {
    return 'department is required and must be a non-empty string';
  }
  if (typeof ticketCount !== 'number' || !Number.isInteger(ticketCount) || ticketCount <= 0) {
    return 'ticketCount must be a positive integer';
  }
  if (paymentStatus !== 'Paid' && paymentStatus !== 'Pending') {
    return 'paymentStatus must be either Paid or Pending';
  }

  return null;
}

// 1. GET all records
app.get('/api/registrations', (req, res) => {
  res.status(200).json(registrations);
});

// 6. Filter records by department (case-insensitive) - declared before /:id
app.get('/api/registrations/filter', (req, res) => {
  const { department } = req.query;
  if (!department || typeof department !== 'string') {
    return res.status(200).json([]);
  }
  const filtered = registrations.filter(
    (r) => r.department.toLowerCase() === department.trim().toLowerCase()
  );
  res.status(200).json(filtered);
});

// 7. GET pending registrations - declared before /:id
app.get('/api/registrations/pending', (req, res) => {
  const pending = registrations.filter((r) => r.paymentStatus === 'Pending');
  res.status(200).json(pending);
});

// 3. GET registration by ID
app.get('/api/registrations/:id', (req, res) => {
  const id = Number(req.params.id);
  const record = registrations.find((r) => r.id === id);
  if (!record) {
    return res.status(404).json({ error: 'Registration not found' });
  }
  res.status(200).json(record);
});

// 2. POST a new record
app.post('/api/registrations', (req, res) => {
  const error = validateRegistration(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const newRecord = {
    id: nextId++,
    participantName: req.body.participantName.trim(),
    eventName: req.body.eventName.trim(),
    department: req.body.department.trim(),
    ticketCount: req.body.ticketCount,
    paymentStatus: req.body.paymentStatus,
  };

  registrations.push(newRecord);
  res.status(201).json(newRecord);
});

// 4. PUT / update a record
app.put('/api/registrations/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = registrations.findIndex((r) => r.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Registration not found' });
  }

  const error = validateRegistration(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const updatedRecord = {
    id,
    participantName: req.body.participantName.trim(),
    eventName: req.body.eventName.trim(),
    department: req.body.department.trim(),
    ticketCount: req.body.ticketCount,
    paymentStatus: req.body.paymentStatus,
  };

  registrations[index] = updatedRecord;
  res.status(200).json(updatedRecord);
});

// 5. DELETE a record
app.delete('/api/registrations/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = registrations.findIndex((r) => r.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Registration not found' });
  }

  registrations.splice(index, 1);
  res.status(200).json({ message: 'Registration deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});