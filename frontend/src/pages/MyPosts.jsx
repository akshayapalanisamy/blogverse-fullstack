import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function MyPosts() {
  const [posts, setPosts] = useState([]);
  const { user } = useAuth();

  const load = async () => {
    const { data } = await api.get("/posts");
    setPosts(data.filter((post) => post.author?._id === user.id));
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!confirm("Delete this post permanently?")) return;
    await api.delete(`/posts/${id}`);
    setPosts(posts.filter((post) => post._id !== id));
  };

  return (
    <section>
      <h1 className="page-title">My Posts</h1>
      <div className="manage-list">
        {posts.map((post) => (
          <div className="manage-card" key={post._id}>
            <div>
              <h2>{post.title}</h2>
              <p>{post.content.slice(0, 100)}...</p>
            </div>
            <div className="actions">
              <Link to={`/post/${post._id}`}>View</Link>
              <Link to={`/edit/${post._id}`}>Edit</Link>
              <button onClick={() => remove(post._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
