const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
  userId: String,
  text: String,
  image: String,
  likes: [],
  comments: []
}, { timestamps: true });

module.exports = mongoose.model("Post", PostSchema);