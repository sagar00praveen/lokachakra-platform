import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./db";
import { errorHandler } from "./middleware/error";
import userRoutes from "./routes/userRoutes";
import registrationRoutes from "./routes/registrationRoutes";
import contactRoutes from "./routes/contactRoutes";
import authRoutes from "./routes/authRoutes";
import newsRoutes from "./routes/newsRoutes";
import { handleDemo } from "./routes/demo";

export function createServer() {
  const app = express();

  // Connect to Database
  connectDB();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // New Routes
  app.use("/api/users", userRoutes);
  app.use("/api/registrations", registrationRoutes);
  app.use("/api/contact", contactRoutes);
  app.use("/api/auth", authRoutes);
  app.use("/api/news", newsRoutes);

  // Error Handling (Must be last)
  app.use(errorHandler);

  return app;
}
