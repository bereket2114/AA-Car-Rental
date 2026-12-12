import dns from 'dns';
import mongoose from 'mongoose';
import 'dotenv/config';

// Only override DNS locally; Vercel resolves MongoDB SRV records natively
if (!process.env.VERCEL) {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
}

const url = process.env.MONGO_URL;

const options = {
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 45000,
  maxPoolSize: 10,
};

// Reuse the connection instance across warm Vercel invocations
const dbConnection =
  globalThis.__dbConnection || mongoose.createConnection();

if (!globalThis.__dbConnection) {
  globalThis.__dbConnection = dbConnection;

  dbConnection.on('connected', () => {
    console.log('Successfully connected to MongoDB');
  });

  dbConnection.on('disconnected', () => {
    globalThis.__dbConnectionPromise = null;
  });

  dbConnection.on('error', (err) => {
    console.error('MongoDB connection error:', err);
  });
}

export async function connectDB() {
  // 1 = connected
  if (dbConnection.readyState === 1) {
    return dbConnection;
  }

  if (!url) {
    throw new Error('MONGO_URL environment variable is missing');
  }

  // Open a connection once and share the promise with concurrent requests
  if (!globalThis.__dbConnectionPromise || dbConnection.readyState === 0) {
    globalThis.__dbConnectionPromise = dbConnection
      .openUri(url, options)
      .catch((err) => {
        globalThis.__dbConnectionPromise = null;
        throw err;
      });
  }

  await globalThis.__dbConnectionPromise;
  return dbConnection;
}

export default dbConnection;