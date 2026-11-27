require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

// اتصال مرة واحدة وإعادة استخدامه
let connected = false;
app.use(async (req, res, next) => {
  if (!connected) {
    await mongoose.connect(process.env.MONGO_URI);
    connected = true;
  }
  next();
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/tasks', require('./routes/tasks'));

if (process.env.VERCEL) {
  module.exports = app;
} else {
  app.listen(process.env.PORT || 5000, () => console.log('Server running'));
}