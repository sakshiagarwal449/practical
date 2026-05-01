const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Custom middleware that logs each request
app.use((req, res, next) => {
  const currentTime = new Date().toISOString();
  console.log(`Request received at: ${currentTime} - ${req.method} ${req.url}`);
  next();
});

let users = [];
let nextId = 1;

const createResponse = (message, extra = {}) => ({
  message,
  time: new Date().toISOString(),
  ...extra,
});

app.get('/', (req, res) => {
  res.json(createResponse('Server Running'));
});

app.get('/users', (req, res) => {
  res.json(createResponse('Users retrieved', { users }));
});
