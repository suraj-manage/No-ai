
import app from "@/app";
import "dotenv/config";

const PORT = Number(process.env.PORT);

const server = app.listen(PORT, () => {
  console.log(`🚀 ResolveFlow API running on port ${PORT}`);
});

// Graceful shutdown
const shutdown = (signal: string) => {
  console.log(`${signal} received. Shutting down server...`);

  server.close(() => {
    console.log("HTTP server closed.");
    process.exit(0);
  });
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
