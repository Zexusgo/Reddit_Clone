import express from "express";
import Post from "./posts_model.js";
import User from "./mongodb_model.js";
import multer from "multer";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.get("/posts", async (req, res) => {
  try {
    const posts = await Post.find();
    res.json({ posts });
  } catch (err) {
    console.error("Error fetching posts", err);
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

router.post("/posts", upload.single("image"), async (req, res) => {
  try {
    const { title, content, authorId } = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const author = await User.findById(authorId);

    const newPost = new Post({
      title,
      content,
      imageUrl: imagePath,
      author: author ? author._id : null,
    });

    await newPost.save();
    res.json({ message: "Post created successfully", post: newPost });
  } catch (err) {
    console.error("Error creating post", err);
    res.status(500).json({ error: "Failed to create post" });
    console.error("Error creating post:", err.message, err.stack);
  }
});

export default router;
