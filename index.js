import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import categoryRoutes from "./src/routes/categoriesRoutes.js";
import imagekit from "./src/utils/imagekit.js";
import imageRoutes from './src/routes/imageRoutes.js'

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.send("✅ Server is Live");
});

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB connected");
  })
  .catch((err) => console.log(err));

app.use("/api", categoryRoutes);
app.use('/api', imageRoutes)

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at: http://localhost:${PORT}`);
});
