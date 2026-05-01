import express from "express";
import { connectDB } from "./db.js";
import { PORT } from "./config.js";
import authRoutes from "./routes/auth.js"
import contentRoutes from"./routes/content.js"
import brainRoutes from "./routes/brain.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/v1", authRoutes);
app.use("/api/v1/content", contentRoutes);
app.use("/api/v1/brain", brainRoutes);

connectDB();

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})

// app.post("/api/v1/signup", (req, res) => {

// })

// app.post("/api/v1/signin", (req, res) => {

// })

// app.get("/api/v1/content", (req, res) => {

// })

// app.delete("/api/v1/content", (req, res) => {

// })

// app.post("/api/v1/brain/share", (req, res) => {

// })

// app.get("/api/v1/brain/:shareLink")