import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import itemRoutes from "./routes/itemRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use(cors({ origin: "http://localhost:3000" }));
app.get("/api/items", (req, res) => {
  res.json([{ name: "Item 1" }, { name: "Item 2" }]);
});

app.use("/api/items", itemRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server ${PORT} portunda işə düşdü`));
