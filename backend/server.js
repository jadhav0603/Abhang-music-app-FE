require('dotenv').config();

const cors = require('cors');
const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const favoriteRoutes = require('./routes/favoriteRoutes');

const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend is running.',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/favorites', favoriteRoutes);

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found.',
  });
});

app.use((error, _req, res, _next) => {
  if (error.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: Object.values(error.errors)
        .map(item => item.message)
        .join(', '),
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'User already exists.',
    });
  }

  return res.status(500).json({
    success: false,
    message: error.message || 'Internal server error.',
  });
});

const startServer = async () => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured.');
  }

  await connectDB();

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
};

startServer().catch(error => {
  console.error('Failed to start backend server:', error.message);
  process.exit(1);
});
