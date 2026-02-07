const express = require("express");
const Post = require("../models/Post");
const multer = require("multer");

const router = express.Router();

const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/", upload.single("image"), async (req, res) => {
  try {
    const newPost = new Post({
      userId: req.body.userId,
      text: req.body.text || "",
      image: req.file ? req.file.filename : "",
    });

    await newPost.save();
    res.json(newPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


router.get("/", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});


router.put("/like/:id", async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post.likes.includes(req.body.userId)) {
    post.likes.push(req.body.userId);
  }

  await post.save();
  res.json({ message: "Liked" });
});


router.put("/comment/:id", async (req, res) => {
  const post = await Post.findById(req.params.id);

  post.comments.push({
    userId: req.body.userId,
    text: req.body.text
  });

  await post.save();
  res.json({ message: "Comment added" });
});

module.exports = router;