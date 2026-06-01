import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import connectDB from "./config/db.js";

import healthRoutes from "./routes/healthRoutes.js";

import notFound from "./middleware/notFoundMiddleware.js";
import errorHandler from "./middleware/errorMiddleware.js";
import authRoutes from "./routes/authRoutes.js";
import protectedRoute from "./routes/protectedRoute.js";
import resumeRoutes from "./routes/resumeRoutes.js";

dotenv.config();

connectDB();

const app = express();
app.use(
  "/api/resume",
  resumeRoutes
);
app.use(
  "/uploads",
  express.static("uploads")
);

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(helmet());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});

app.use(limiter);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message:
      "AI Placement Analyzer API Running",
  });
});

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);

app.use(
  "/api/protected",
  protectedRoute
);


app.use(notFound);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server Running On Port ${PORT}`
  );
});