import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  const preview =
    post.content.length > 160 ? post.content.slice(0, 160) + "..." : post.content;

  return (
    <div className="post-card">
      <h3>
        <Link to={`/posts/${post._id}`}>{post.title}</Link>
      </h3>
      <p className="meta">
        By {post.author?.name || "Unknown"} ·{" "}
        {new Date(post.createdAt).toLocaleDateString()}
      </p>
      <p>{preview}</p>
    </div>
  );
}
