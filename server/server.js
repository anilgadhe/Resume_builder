
import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./configs/db.js";
import userRouter from "./routes/userRoutes.js";
import resumeRouter from "./routes/resumeRoutes.js";
import aiRouter from "./routes/aiRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

// ✅ Connect to MongoDB
await connectDB();

// ✅ Allow JSON in requests
app.use(express.json());

// ✅ CORS setup
app.use(
  cors({
    origin: [
      "https://resume-builder-eight-beta-44.vercel.app/",  // your deployed frontend
      "http://localhost:5173",             // for local testing
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // if using cookies or auth tokens
  })
);

// ✅ Test route
app.get("/", (req, res) => {
  res.send("✅ Server is live and running...");
});

// ✅ All routes
app.use("/api/users", userRouter);
app.use("/api/resumes", resumeRouter);
app.use("/api/ai", aiRouter);

// ✅ Global error handler (optional, for better debugging)
app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);
  res.status(500).json({ message: "Internal Server Error" });
});


app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
