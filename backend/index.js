import dotenv from "dotenv";
dotenv.config();
import express from "express";
const app = express();
import connectDB from "./config/db.js"
import keyRoutes from './routes/keyRoutes.js'
import executionRoutes from "./routes/executionRoutes.js"
import redis from './config/redis.js';
import cors from "cors";
app.use(express.json());
app.use(
  cors({
    origin: "*", // For development
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
)
app.use('/api/key', keyRoutes);
app.use("/api", executionRoutes);
connectDB();

app.get("/", (req, res) => {
    res.send("Hello World!");
});
app.listen(3000);
console.log("Server is running on port 3000");