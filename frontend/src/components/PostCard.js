import { useState } from "react";
import axios from "axios";

function PostCard({ post, fetchPosts }) {
  const [commentText, setCommentText] = useState("");

  const handleLike = async () => {
    await axios.put(`http://localhost:5000/api/posts/like/${post._id}`, {
      userId: "123"
    });
    fetchPosts();
  };

  const handleComment = async () => {
    if (!commentText.trim()) return;

    await axios.put(`http://localhost:5000/api/posts/comment/${post._id}`, {
      userId: "123",
      text: commentText
    });

    setCommentText("");
    fetchPosts();
  };

  return (
    <div className="postCard">
     <p>{post.text || "No text in this post"}</p>

      {post.image && (
        <img
          src={`http://localhost:5000/uploads/${post.image}`}
          alt=""
          style={{ width: "100%", borderRadius: "8px" }}
        />
      )}

      <button className="smallBtn" onClick={handleLike}>
        Like
      </button>

      <div style={{ fontSize: "12px", marginTop: "5px" }}>
        Likes: {post.likes.length} | Comments: {post.comments.length}
      </div>

      <div className="commentBox">
        <input
          placeholder="Write a comment..."
          className="input"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
        />
        <button className="smallBtn" onClick={handleComment}>
          Comment
        </button>
      </div>

      {post.comments.map((c, index) => (
        <div key={index} style={{ marginTop: "5px" }}>
          {c.text}
        </div>
      ))}
    </div>
  );
}

export default PostCard;