import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "", tags: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/posts/${id}`).then((res) => {
      const post = res.data.post;
      setForm({
        title: post.title,
        content: post.content,
        tags: (post.tags || []).join(", "),
      });
      setLoading(false);
    });
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const tags = form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      await api.put(`/posts/${id}`, { title: form.title, content: form.content, tags });
      navigate(`/posts/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not update post");
    }
  };

  if (loading) return <div className="page">Loading...</div>;

  return (
    <div className="page narrow">
      <h1>Edit Post</h1>
      <form onSubmit={handleSubmit} className="form">
        <input name="title" value={form.title} onChange={handleChange} required />
        <textarea name="content" rows={10} value={form.content} onChange={handleChange} required />
        <input name="tags" value={form.tags} onChange={handleChange} placeholder="Tags (comma separated)" />
        {error && <p className="error">{error}</p>}
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}
