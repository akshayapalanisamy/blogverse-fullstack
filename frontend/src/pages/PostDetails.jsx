import React from "react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function PostDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const loadPost = async () => {
    const { data } = await api.get(`/posts/${id}`);
    setPost(data.post);
    setComments(data.comments);
  };

  useEffect(() => {
    loadPost();
  }, [id]);

  const addComment = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const { data } = await api.post("/comments", { postId: id, text });
    setComments([data, ...comments]);
    setText("");
  };

  if (!post) return <p className="center">Opening story...</p>;

  return (
    <section className="details">
      {post.coverImage && <img src={post.coverImage} alt={post.title} className="details-cover" />}
      <div className="details-card">
        <div className="tags">
          {post.tags?.map((tag) => <span key={tag}>#{tag}</span>)}
        </div>
        <h1>{post.title}</h1>
        <p className="byline">By {post.author?.name} • {new Date(post.createdAt).toLocaleString()}</p>
        <article className="content">{post.content}</article>
      </div>

      <div className="comments">
        <h2>Comments</h2>
        {user ? (
          <form onSubmit={addComment} className="comment-form">
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a thoughtful comment..." />
            <button>Post</button>
          </form>
        ) : (
          <p><Link to="/login">Login</Link> to comment.</p>
        )}

        {comments.map((comment) => (
          <div className="comment" key={comment._id}>
            <strong>{comment.user?.name}</strong>
            <p>{comment.text}</p>
            <small>{new Date(comment.createdAt).toLocaleString()}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
