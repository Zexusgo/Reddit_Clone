import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import authRoutes from "./handling_authentication.js";
import logRoutes from "./login_request.js";
import postRoutes from "./posts_routes.js"
import path from "path"

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/redditClone")
  .then(() => console.log("DB Connected"))
  .catch((err) => console.error("DB error", err));

app.use("/", authRoutes);
app.use("/", logRoutes);
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")))
app.use("/", postRoutes)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
