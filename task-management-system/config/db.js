// config/db.js
// Connects our app to MongoDB Atlas using Mongoose.
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing. Add it to your .env file.');
    }

    const connection = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    // Without a database the API is useless, so we stop the app with a clear message.
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

// Log problems that happen AFTER the first successful connection.
mongoose.connection.on('error', (error) => {
  console.error(`MongoDB runtime error: ${error.message}`);
});
mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected.');
});

module.exports = connectDB;
