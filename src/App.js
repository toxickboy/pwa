import React, { useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [posts, setPosts] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPost = {
      title: title,
      description: desc,
      date: new Date().toLocaleString(),
    };

    setPosts([...posts, newPost]);
    setTitle("");
    setDesc("");
  };

  return (
    <div className="container">
      <h2>Post Metadata App</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Enter Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          required
        />

        <button type="submit">Post</button>
      </form>

      <div className="posts">
        {posts.map((post, index) => (
          <div key={index} className="card">
            <h3>{post.title}</h3>
            <p>{post.description}</p>
            <small>{post.date}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;