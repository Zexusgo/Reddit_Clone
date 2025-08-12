import express from "express";
import User from "./mongodb_model.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  const { email, name, password } = req.body;
  console.log("Recieved:", email, password);
  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ error: "Email not found" });
    }

    if (user.password !== password) {
      return res.status(400).json({ error: "Incorrect password" });
    }

    if (user.name !== name) {
      return res.status(400).json({ error: "Incorrect username" });
    }

    res.json({
      message: "Login successful",
      _id: user._id,
      name: user.name,
      email: user.email,
    });
  } catch (err) {
    console.error("Login error", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
