import express from "express";
import type { Request, Response } from "express";
import mongoose from "mongoose";

// =======================
// MongoDB Connection
// =======================
const MONGO_URI = "mongodb://127.0.0.1:27017/mydb"; // Replace with your MongoDB URI

const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected successfully!");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1); // Exit if DB connection fails
  }
};

// Call the connection function
connectDB();

// =======================
// Express App Setup
// =======================
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());




app.get("/", (req: Request, res: Response) => {
  res.send("Hello TypeScript + Express + MongoDB!");
});



app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
