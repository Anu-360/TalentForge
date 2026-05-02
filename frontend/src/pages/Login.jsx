import { useState } from "react";
import axios from "axios";
import "./Login.css";
import {FaEye, FaEyeSlash} from 'react-icons/fa';


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

const handleLogin = async () => {
  setLoading(true);
  try {
    const res = await axios.post("http://127.0.0.1:8000/auth/login", {
      email,
      password,
    });

    localStorage.setItem("token", res.data.access_token);
    localStorage.setItem("role", res.data.role);

    // 👉 redirect
    window.location.href = "/dashboard";

  } catch (err) {
    alert("Login failed");
  }
};

  return (
    <div className="login-container">
      
      {/* LEFT PANEL */}
      <div className="left-panel">
        <h1>TalentForge</h1>
        <p>Automate internship lifecycle with ease</p>
      </div>

  <div className="right-panel">
  <h2>Welcome</h2>

  {/* EMAIL */}
  <div className="form-row">
    <label>Email Address</label>
    <input
      type="email"
      placeholder="username@hexaware.com"
      onChange={(e) => setEmail(e.target.value)}
    />
  </div>

  {/* PASSWORD */}
  <div className="form-row">
    <label>Password</label>

      <input
        type={show ? "text" : "password"}
        placeholder="Enter password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <span className="eye-icon" onClick={() => setShow(!show)}>
          {show ? <FaEyeSlash /> : <FaEye />}
      </span>
 
  </div>

  {/* FORGOT PASSWORD */}
  <div className="forgot">
    <a href="/forgot-password">Forgot Password?</a>
  </div>

  {/* BUTTONS */}
  <div className="button-row">
  <button className="primary-btn" onClick={handleLogin}>
    Login
  </button>

  <button className="secondary-btn" disabled>
    SSO Login 
  </button>
  </div>
</div>
    </div>
  );
}