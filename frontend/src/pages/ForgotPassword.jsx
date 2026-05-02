import { useState } from "react";
import axios from "axios";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = async () => {
    await axios.post("http://127.0.0.1:8000/auth/forgot-password", { email });
    alert("Reset link sent!");
  };

  return (
    <div className="auth-box">
      <h2>Forgot Password</h2>

      <input
        type="email"
        placeholder="Enter your email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={handleSubmit}>Send Reset Link</button>

      <a href="/">Back to Login</a>
    </div>
  );
}