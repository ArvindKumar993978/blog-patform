import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function CreatePost() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "", tags: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const tags = form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      const res = await api.post("/posts", { title: form.title, content: form.content, tags });
      navigate(`/posts/${res.data.post._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not create post");
    }
  };

  return (
    <div className="page narrow">
      <h1>New Post</h1>
      <form onSubmit={handleSubmit} className="form">
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <textarea name="content" placeholder="Write your post..." rows={10} value={form.content} onChange={handleChange} required />
        <input name="tags" placeholder="Tags (comma separated)" value={form.tags} onChange={handleChange} />
        {error && <p className="error">{error}</p>}
        <button type="submit">Publish</button>
      </form>
    </div>
  );
}
