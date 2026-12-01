import mongoose from 'mongoose';

let lastDbError = null;
let lastMongoHost = null;
let retryTimer = null;

export const getDbStatus = () => ({
  lastDbError,
  lastMongoHost,
});

const connectDB = async () => {
  if (mongoose.connection.readyState === 1 || mongoose.connection.readyState === 2) {
    return mongoose.connection;
  }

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
      family: 4, // Force IPv4 to avoid OpenSSL/TLS alert 80 on Windows & dual-stack hosts
    });

    lastDbError = null;
    if (retryTimer) {
      clearTimeout(retryTimer);
      retryTimer = null;
    }
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    lastDbError = error.message;
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.warn('Retrying MongoDB connection in 15s...');

    if (!retryTimer) {
      retryTimer = setTimeout(() => {
        retryTimer = null;
        connectDB();
      }, 15000);
    }
    return null;
  }
};

export default connectDB;
