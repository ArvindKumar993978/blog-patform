import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import CommentList from "../components/CommentList";

export default function PostDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [postRes, commentsRes] = await Promise.all([
        api.get(`/posts/${id}`),
        api.get(`/posts/${id}/comments`),
      ]);
      setPost(postRes.data.post);
      setComments(commentsRes.data.comments);
      setLoading(false);
    };
    load();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this post?")) return;
    await api.delete(`/posts/${id}`);
    navigate("/");
  };

  if (loading) return <div className="page">Loading...</div>;
  if (!post) return <div className="page">Post not found.</div>;

  const isAuthor = user && post.author?._id === user._id;

  return (
    <div className="page">
      <h1>{post.title}</h1>
      <p className="meta">
        By {post.author?.name} · {new Date(post.createdAt).toLocaleDateString()}
      </p>

      {isAuthor && (
        <div className="post-actions">
          <Link to={`/posts/${id}/edit`}>Edit</Link>
          <button onClick={handleDelete}>Delete</button>
        </div>
      )}

      <div className="post-content">
        {post.content.split("\n").map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <CommentList
        postId={id}
        comments={comments}
        onCommentAdded={(c) => setComments([...comments, c])}
      />
    </div>
  );
}
