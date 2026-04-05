const mongoose = require('mongoose');

const DEFAULT_DB_NAME = 'rewardhub';

const connectDB = async () => {
  const mongoUrl = process.env.MONGODB_URL;

  if (!mongoUrl) {
    throw new Error('MONGODB_URL is not configured.');
  }

  await mongoose.connect(mongoUrl, {
    dbName: DEFAULT_DB_NAME,
  });

  console.log(`MongoDB connected to ${DEFAULT_DB_NAME}`);
};

module.exports = connectDB;
