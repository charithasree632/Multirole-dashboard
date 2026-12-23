import mongoose from "mongoose";

let connection: Promise<typeof mongoose> | null = null;

// Reuse one connection, so Vercel does not reconnect on every request
const connectDB = async (): Promise<void> => {
  if (!connection) {
    connection = mongoose.connect(process.env.MONGO_URI as string).then((conn) => {
      console.log(`MongoDB connected: ${conn.connection.host}`);
      return conn;
    });
  }
  try {
    await connection;
  } catch (error) {
    connection = null; // try again on the next request
    console.error("Database connection failed. Is MongoDB running?", error);
    throw error;
  }
};

export default connectDB;
