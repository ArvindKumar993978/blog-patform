import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

export default function CommentList({ postId, comments, onCommentAdded }) {
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const res = await api.post(`/posts/${postId}/comments`, { text });
      onCommentAdded(res.data.comment);
      setText("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not post comment");
    }
  };

  return (
    <div className="comments">
      <h4>Comments ({comments.length})</h4>
      {comments.map((c) => (
        <div key={c._id} className="comment">
          <strong>{c.author?.name || "Unknown"}</strong>
          <p>{c.text}</p>
        </div>
      ))}

      {user ? (
        <form onSubmit={handleSubmit} className="comment-form">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment..."
            rows={3}
          />
          {error && <p className="error">{error}</p>}
          <button type="submit">Post Comment</button>
        </form>
      ) : (
        <p className="meta">Log in to leave a comment.</p>
      )}
    </div>
  );
}
