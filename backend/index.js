import dotenv from "dotenv";
dotenv.config();
import express from "express";
const app = express();
import connectDB from "./config/db.js"
import keyRoutes from './routes/keyRoutes.js'
app.use('/api/key',keyRoutes);
connectDB();
app.get("/", (req, res) => {
    res.send("Hello World!");
});
app.listen(3000);
console.log("Server is running on port 3000");