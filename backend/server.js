import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import analyzeProjectRouter from "./routes/analyzeProject.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigin =
  process.env.CLIENT_ORIGIN || process.env.VERCEL_URL || "http://localhost:5173";

app.use(
  cors({
    origin: allowedOrigin,
    credentials: false,
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Coalition Builder API running" });
});

app.use("/analyze-project", analyzeProjectRouter);

app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({
    error: "Internal server error",
    details: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

app.listen(PORT, () => {
  console.log(`Coalition Builder backend listening on port ${PORT}`);
});

