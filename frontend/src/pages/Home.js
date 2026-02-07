import { useEffect, useState } from "react";
import axios from "axios";
import "../styles.css";
import CreatePost from "../components/CreatePost";
import PostList from "../components/PostList";

function Home() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    const res = await axios.get("http://localhost:5000/api/posts");
    setPosts(res.data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="feed">
      <h2 className="title">Social Feed</h2>

      <CreatePost fetchPosts={fetchPosts} />
      <PostList posts={posts} fetchPosts={fetchPosts} />
    </div>
  );
}

export default Home;