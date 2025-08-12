import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginsuccess } from "../store/user_Slice";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.user.user);
  console.log("Login component sees user:", user);

  const handlesubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, name, password }),
    });

    const data = await res.json();
    console.log("Raw backend data:", data);

    if (data.error) {
      setError(true);
      setMessage(data.error);
    } else {
      setError(false);
      setMessage(data.message);
      dispatch(
        loginsuccess({ _id: data._id, name: data.name, email: data.email })
      );
      console.log("Dispatching user:", {
        _id: data._id,
        name: data.name,
        email: data.email,
      });

      navigate(`/home`);
    }
  };

  const handleregister = (e) => {
    e.preventDefault();
    navigate(`/createacc`);
  };

  return (
    <div>
      <div>
        <h2>Log in</h2>
      </div>

      <div>
        <p>
          By continuing, you agree to our User Agreement and <br />
          acknowledge that you understand the Privacy Policy.
        </p>
        {/*add links in user agreement and Privacy policy.*/}
      </div>

      <form onSubmit={handlesubmit}>
        <div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
          />
          <br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
          <br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />
        </div>
        {message && <div>{message}</div>}
        <br />
        <div>
          <input type="submit" />
          <button
            onClick={handleregister}
            style={{ fontSize: "12px", padding: "6px 12px" }}
          >
            Create Account.
          </button>
        </div>
      </form>
    </div>
  );
}
