import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import PostCard from "../components/PostCard";

export default function Profile() {
  const { user } = useAuth();
  const [myPosts, setMyPosts] = useState([]);

  useEffect(() => {
    if (!user) return;
    api.get("/posts").then((res) => {
      setMyPosts(res.data.posts.filter((p) => p.author?._id === user._id));
    });
  }, [user]);

  if (!user) return <div className="page">Please log in.</div>;

  return (
    <div className="page">
      <h1>{user.name}</h1>
      {user.bio && <p>{user.bio}</p>}
      <p className="meta">{user.email}</p>

      <h2>My Posts</h2>
      {myPosts.length === 0 ? (
        <p>You haven't published anything yet.</p>
      ) : (
        myPosts.map((post) => <PostCard key={post._id} post={post} />)
      )}
    </div>
  );
}
