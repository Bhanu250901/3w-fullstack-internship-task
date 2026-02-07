import { useState } from "react";
import axios from "axios";

function CreatePost({ fetchPosts }) {
  const [text, setText] = useState("");

  

  const handlePost = async () => {
    if (!text.trim()) return;

    await axios.post("http://localhost:5000/api/posts", {
      userId: "123",
      text
    });

    setText("");
    fetchPosts();
  };

  return (
    <div className="postCard">
      <textarea
        placeholder="What's on your mind?"
        className="input"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="button" onClick={handlePost}>
        Post
      </button>
    </div>
  );
}

export default CreatePost;