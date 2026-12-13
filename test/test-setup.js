const mongoose = require('mongoose');

let dbConnected = false;

before(async function () {
  this.timeout(5000);
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/your_database_name';
  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 1500 });
    dbConnected = true;
  } catch (err) {
    console.warn(`Skipping MongoDB connection in test setup (${err.message})`);
  }
});

after(async function () {
  this.timeout(5000);
  if (dbConnected || mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
});
