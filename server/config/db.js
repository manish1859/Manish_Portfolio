import mongoose from 'mongoose';

let lastDbError = null;
let lastMongoHost = null;

export const getDbStatus = () => ({
  lastDbError,
  lastMongoHost,
});

const connectDB = async () => {
  try {
    const rawUri =
      process.env.MONGO_URI ||
      process.env.MONGODB_URI ||
      'mongodb://127.0.0.1:27017/manish_portfolio';

    // Strip accidental surrounding quotes or whitespace pasted into cloud env dashboards
    const mongoUri = rawUri.trim().replace(/^["']|["']$/g, '');

    // Extract safe host for diagnostics (never exposes credentials)
    const hostMatch = mongoUri.match(/@([^/?]+)/) || mongoUri.match(/mongodb:\/\/([^/?]+)/);
    lastMongoHost = hostMatch ? hostMatch[1] : 'unknown';

    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
    lastDbError = null;
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    lastDbError = error.message;
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.warn('Backend will continue running, but database operations will fail until MongoDB is available.');
    return null;
  }
};

export default connectDB;
