import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import mongoose from "mongoose";
import { contentRouter } from "./routes/content.js";
import { learnerRouter } from "./routes/learner.js";
import { collectionsRouter } from "./routes/collections.js";
import { dataRouter } from "./routes/data.js";

export function createApp({
  clientOrigin = "http://localhost:5173",
  quiet = false,
} = {}) {
  const app = express();

  const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:3000",
    "https://ui-ux-academy.vercel.app",
    "https://ui-ux-academy-ffu2jjyle-nitish-pandits-projects.vercel.app",
  ];

  app.use(
    cors({
      origin: allowedOrigins,
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    }),
  );

  app.use(express.json({ limit: "5mb" }));
  if (!quiet) app.use(morgan("dev"));

  app.get("/api/health", (_req, res) =>
    res.json({
      ok: mongoose.connection.readyState === 1,
      db: mongoose.connection.name,
      state: mongoose.connection.readyState,
    }),
  );

  app.use("/api", contentRouter);
  app.use("/api/learner", learnerRouter);
  app.use("/api", collectionsRouter);
  app.use("/api", dataRouter);

  app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));

  // Production: serve the built React app (client/dist) from the same server.
  const dist = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "../../client/dist",
  );
  if (fs.existsSync(path.join(dist, "index.html"))) {
    app.use(express.static(dist));
    app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));
  }

  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    const status = err.status || (err.name === "ValidationError" ? 400 : 500);
    if (status >= 500) console.error(err);
    res
      .status(status)
      .json({ error: status >= 500 ? "Server error" : err.message });
  });

  return app;
}

let connectionPromise = null;

const vercelApp = express();

vercelApp.use(async (_req, res, next) => {
  try {
    if (!connectionPromise) {
      connectionPromise = mongoose
        .connect(process.env.MONGODB_URI, {
          dbName: process.env.MONGODB_DB || "ui_ux_academy",
          serverSelectionTimeoutMS: 5000,
        })
        .catch((error) => {
          connectionPromise = null;
          throw error;
        });
    }

    await connectionPromise;
    next();
  } catch {
    res.status(503).json({
      error: "Database connection failed",
    });
  }
});

vercelApp.use(
  createApp({
    clientOrigin: process.env.CLIENT_ORIGIN,
  }),
);

export default vercelApp;
