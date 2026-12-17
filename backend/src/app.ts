import express from "express";
import cors from "cors";
import type { Express } from "express";

const app: Express = express();

// Security configurations
app.disable("x-powered-by");

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,
}));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/api/v1/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "ResolveFlow API is healthy",
    timestamp: new Date().toISOString(),
  });
});

export default app;