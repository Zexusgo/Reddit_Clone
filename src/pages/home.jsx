import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function Home() {
  const user = useSelector((state) => state.user.user);
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    console.log("Fetching posts from backend...");
    fetch("http://localhost:5000/posts")
      .then((res) => {
        console.log("GET /posts status:", res.status);
        return res.json();
      })
      .then((data) => {
        console.log("API response:", data);
        setPosts(data.posts);
      })
      .catch((err) => console.error("Error fetching posts:", err));
  }, []);

  console.log("Home mounted, user:", user);

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Submitting new post...");
    console.log("Title:", title);
    console.log("Content:", content);
    console.log("Author ID:", user?._id);
    console.log("Image:", image);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("authorId", user?._id);
    if (image) {
      formData.append("image", image);
    }

    try {
      const res = await fetch("http://localhost:5000/posts", {
        method: "POST",
        body: formData,
      });

      console.log("POST /posts status:", res.status);

      const text = await res.text(); // first read raw text to catch HTML errors
      console.log("Raw server response:", text);

      let data;
      try {
        data = JSON.parse(text);
      } catch (parseErr) {
        console.error("Error parsing JSON:", parseErr);
        return;
      }

      console.log("Parsed JSON:", data);

      if (data?.post) {
        setPosts((prev) => [data.post, ...prev]);
      }

      setTitle("");
      setContent("");
      setImage(null);
    } catch (err) {
      console.error("Error in handleSubmit:", err);
    }
  };

  return (
    <div>
      {user ? <h1>Welcome, {user.name}</h1> : <h1>Welcome</h1>}

      {user && (
        <form
          onSubmit={handleSubmit}
          style={{
            marginBottom: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            maxWidth: "400px",
          }}
        >
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
          <button type="submit">Post</button>
        </form>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {posts.map((post) => (
          <div
            key={post._id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "8px",
              background: "#fff",
            }}
          >
            <h2>{post.title}</h2>
            <p>{post.content}</p>
            {post.imageUrl && (
              <img
                src={`http://localhost:5000${post.imageUrl}`}
                alt={post.title}
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "4px",
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
