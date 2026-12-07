// Express application: JSON API under /api plus the static front end in /public.
const express = require('express'), path = require('path');
const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use('/api', require('./routes/api'));
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use((e, q, s, n) => s.status(400).json({ error: 'Bad request' }));
module.exports = app;
