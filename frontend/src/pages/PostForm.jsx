import React from "react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";

export default function PostForm({ editMode = false }) {
  const [form, setForm] = useState({
    title: "",
    content: "",
    coverImage: "",
    tags: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (editMode) {
      api.get(`/posts/${id}`).then(({ data }) => {
        const p = data.post;
        setForm({
          title: p.title,
          content: p.content,
          coverImage: p.coverImage || "",
          tags: p.tags?.join(", ") || ""
        });
      });
    }
  }, [editMode, id]);

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    const payload = {
      ...form,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean)
    };

    try {
      const { data } = editMode
        ? await api.put(`/posts/${id}`, payload)
        : await api.post("/posts", payload);

      navigate(`/post/${data._id || id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not save post");
    }
  };

  return (
    <div className="editor">
      <h1>{editMode ? "Edit your post" : "Create a jaw-dropping post"}</h1>
      {error && <div className="error">{error}</div>}
      <form onSubmit={submit}>
        <input placeholder="Post title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <input placeholder="Cover image URL optional" value={form.coverImage} onChange={(e) => setForm({ ...form, coverImage: e.target.value })} />
        <input placeholder="Tags: tech, life, college" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
        <textarea placeholder="Write your content..." value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required />
        <button>{editMode ? "Update Post" : "Publish Post"}</button>
      </form>
    </div>
  );
}
