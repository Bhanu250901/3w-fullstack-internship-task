import { useState } from "react";
import axios from "axios";
import "../styles.css";
import { useNavigate } from "react-router-dom";
function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
   const navigate = useNavigate();
  const handleSignup = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        { email, password }
      );
      alert(res.data.message);
    } catch (error) {
      alert(error.response?.data?.message || "Error");
    }
  };

  return (
  <div className="card">
    <h2 className="title">Signup</h2>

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

    <button className="button" onClick={handleSignup}>
      Signup
    </button>

   
    <p style={{ marginTop: "15px", textAlign: "center" }}>
      Already have an account?{" "}
      <span
        style={{ color: "#1877f2", cursor: "pointer", fontWeight: "bold" }}
        onClick={() => navigate("/")}
      >
        Login
      </span>
    </p>
  </div>
);
}

export default Signup;