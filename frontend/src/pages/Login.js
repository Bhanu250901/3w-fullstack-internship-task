import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      alert(res.data.message);
      localStorage.setItem("userId", "123");
      navigate("/home");
    } catch (error) {
      alert(error.response?.data?.message || "Error");
    }
  };

 return (
  <div className="card">
    <h2 className="title">Login</h2>

    <input
      type="email"
      placeholder="Email"
      className="input"
      onChange={(e) => setEmail(e.target.value)}
    />

    <input
      type="password"
      placeholder="Password"
      className="input"
      onChange={(e) => setPassword(e.target.value)}
    />

    <button className="button" onClick={handleLogin}>
      Login
    </button>

    
    <p style={{ marginTop: "15px", textAlign: "center" }}>
      Don’t have an account?{" "}
      <span
        style={{ color: "#1877f2", cursor: "pointer", fontWeight: "bold" }}
        onClick={() => navigate("/signup")}
      >
        Signup
      </span>
    </p>
  </div>
);
}

export default Login;