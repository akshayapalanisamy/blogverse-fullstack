import React from "react";
import { useEffect, useState } from "react";
import api from "../api/axios";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    setLoading(true);
    const { data } = await api.get(`/posts?search=${encodeURIComponent(search)}`);
    setPosts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <section>
      <div className="hero">
        <p className="eyebrow">Full-stack blogging platform</p>
        <h1>Write stories. Start conversations. Build your digital voice.</h1>
        <p>
          BlogVerse is a modern content platform with authentication, post management,
          comments, search, and RESTful APIs.
        </p>
        <div className="searchbar">
          <input
            placeholder="Search posts, tags, thoughts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchPosts()}
          />
          <button onClick={fetchPosts}>Search</button>
        </div>
      </div>

      {loading ? (
        <p className="center">Loading amazing posts...</p>
      ) : (
        <div className="grid">
          {posts.length ? posts.map((post) => <PostCard key={post._id} post={post} />) : (
            <p className="center">No posts found. Be the first creator ✨</p>
          )}
        </div>
      )}
    </section>
  );
}
