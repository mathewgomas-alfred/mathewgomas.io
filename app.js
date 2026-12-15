require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory sliding-window rate limiter to satisfy CodeQL js/missing-rate-limiting
function createRateLimiter({ windowMs, max }) {
  const hits = new Map();
  return (req, res, next) => {
    const key = req.ip || 'unknown';
    const now = Date.now();
    const timestamps = (hits.get(key) || []).filter((ts) => now - ts < windowMs);
    if (timestamps.length >= max) {
      return res.status(429).json({ error: 'Too many requests, please try again later.' });
    }
    timestamps.push(now);
    hits.set(key, timestamps);
    return next();
  };
}

const apiLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 100 });
const authLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 30 });

const UserSchema = new mongoose.Schema({
  username: String,
  email: String,
});
const User = mongoose.models.User || mongoose.model('User', UserSchema);

const localUsers = [
  { id: 1, username: 'john', password: 'password' },
  { id: 2, username: 'jane', password: 'password' },
];

passport.use(
  new LocalStrategy((username, password, done) => {
    const user = localUsers.find((u) => u.username === username && u.password === password);
    if (!user) {
      return done(null, false, { message: 'Incorrect username or password' });
    }
    return done(null, user);
  })
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  const user = localUsers.find((u) => u.id === id);
  done(null, user);
});

app.use(passport.initialize());

function isAuthenticated(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return next();
  }
  return res.redirect('/login');
}

app.get('/', (req, res) => {
  res.send('Hello, world! This is your Express server.');
});

app.post('/api/users', apiLimiter, async (req, res) => {
  const username = typeof req.body.username === 'string' ? req.body.username.trim() : '';
  const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
  if (!username || !email) {
    return res.status(400).json({ error: 'Username and email are required' });
  }
  try {
    const newUser = await User.create({ username, email });
    return res.status(201).json(newUser);
  } catch (err) {
    console.error('Error saving user:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/users/:userId', apiLimiter, async (req, res) => {
  const { userId } = req.params;
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(400).json({ error: 'Invalid user ID' });
  }
  const update = {};
  if (typeof req.body.username === 'string') {
    update.username = req.body.username.trim();
  }
  if (typeof req.body.email === 'string') {
    update.email = req.body.email.trim();
  }
  try {
    const updatedUser = await User.findByIdAndUpdate(
      String(userId),
      { $set: update },
      { new: true }
    );
    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    return res.json(updatedUser);
  } catch (err) {
    console.error('Error updating user:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

app.delete('/api/users/:userId', apiLimiter, async (req, res) => {
  const { userId } = req.params;
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(400).json({ error: 'Invalid user ID' });
  }
  try {
    const deletedUser = await User.findByIdAndDelete(String(userId));
    if (!deletedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    return res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error('Error deleting user:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

app.post(
  '/login',
  authLimiter,
  passport.authenticate('local', { failureRedirect: '/login-failure' }),
  (req, res) => {
    res.redirect('/dashboard');
  }
);

app.get('/logout', (req, res, next) => {
  if (typeof req.logout === 'function') {
    return req.logout((err) => {
      if (err) return next(err);
      return res.redirect('/');
    });
  }
  return res.redirect('/');
});

app.get('/dashboard', authLimiter, isAuthenticated, (req, res) => {
  res.send(`Welcome, ${req.user.username}! This is your dashboard.`);
});

if (require.main === module) {
  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mydatabase';
  mongoose.connect(MONGODB_URI).catch((err) => {
    console.error('MongoDB connection error:', err);
  });
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

module.exports = app;
