import PostCard from "./PostCard";

function PostList({ posts, fetchPosts }) {
  return (
    <div>
      {posts.map((post) => (
        <PostCard
          key={post._id}
          post={post}
          fetchPosts={fetchPosts}
        />
      ))}
    </div>
  );
}

export default PostList;