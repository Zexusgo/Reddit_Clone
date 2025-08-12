import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState(false);

  const navigate = useNavigate();

  const handleLogout = (e) => {
    navigate("/");
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, password }),
      });
      const data = await response.json();

      if (data.error) {
        setError(true);
        setMessage(data.error);
      } else {
        setError(false);
        setMessage(data.message);
      }
    } catch (err) {
      setError(true);
      setMessage("Something went wrong.");
    }
  };

  return (
    <div>
      <div>
        <h2>Create Account</h2>
      </div>
      <form onSubmit={handlesubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <input
          type="password"
          placeholder="Type Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <div>
          <input type="submit" />
          <button
            onClick={handleLogout}
            style={{ fontSize: "12px", padding: "6px 12px" }}
          >
            Logout
          </button>
          {message && <div> {message}</div>}
        </div>
      </form>
    </div>
  );
}
