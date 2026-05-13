import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PostDetails from "./pages/PostDetails";
import PostForm from "./pages/PostForm";
import MyPosts from "./pages/MyPosts";
import { useAuth } from "./context/AuthContext";

const Protected = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:id" element={<PostDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/create" element={<Protected><PostForm /></Protected>} />
          <Route path="/edit/:id" element={<Protected><PostForm editMode /></Protected>} />
          <Route path="/my-posts" element={<Protected><MyPosts /></Protected>} />
        </Routes>
      </main>
    </>
  );
}
