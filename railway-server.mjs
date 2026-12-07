import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import app from "./api/index.js";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(rootDir, "artifacts/nursery-showcase/dist/public");
const indexFile = path.join(publicDir, "index.html");

app.get("/healthz", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use(express.static(publicDir, { index: false }));
app.use((req, res, next) => {
  if (req.method !== "GET" || req.path === "/healthz" || req.path === "/api" || req.path.startsWith("/api/")) {
    return next();
  }
  res.sendFile(indexFile, (error) => {
    if (error) next(error);
  });
});

const port = Number(process.env.PORT || 3000);
if (!Number.isInteger(port) || port <= 0) {
  throw new Error(`Invalid PORT value: ${process.env.PORT}`);
}

const server = app.listen(port, "0.0.0.0", () => {
  console.info(`[railway] listening on port ${port}`);
});
server.on("error", (error) => {
  console.error("[railway] server failed to start", error);
  process.exit(1);
});
