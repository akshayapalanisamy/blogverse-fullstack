import React from "react";
import { Link } from "react-router-dom";
import { CalendarDays, UserRound } from "lucide-react";

export default function PostCard({ post }) {
  return (
    <article className="post-card">
      {post.coverImage && <img src={post.coverImage} alt={post.title} className="cover" />}
      <div className="post-body">
        <div className="tags">
          {post.tags?.slice(0, 3).map((tag) => <span key={tag}>#{tag}</span>)}
        </div>
        <h2>{post.title}</h2>
        <p>{post.content.slice(0, 150)}...</p>
        <div className="meta">
          <span><UserRound size={15} /> {post.author?.name || "Unknown"}</span>
          <span><CalendarDays size={15} /> {new Date(post.createdAt).toLocaleDateString()}</span>
        </div>
        <Link to={`/post/${post._id}`} className="read-more">Read full story →</Link>
      </div>
    </article>
  );
}
