import express from "express";
import User from "./mongodb_model.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  const { email, name, password } = req.body;
  console.log("Recieved:", email, name, password);

  try {
    const newUser = new User({ email, name, password });
    await newUser.save();
    console.log("User saved.");
    res.json({ message: "user registered" });
  } catch (err) {
    console.error("ERROR:", err);

    if (err.code == 11000) {
      return res.status(400).json({ error: "Email already in use." });
    } else {
      console.error("Save Error", err);
      res.status(500).json({ error: "Registration failed" });
    }
  }
});

export default router;
