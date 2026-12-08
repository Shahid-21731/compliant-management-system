import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "USER" });
  const [error, setError] = useState("");
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/auth/register", form);
      loginUser(data);
      navigate(data.user.role === "SUPPORT" ? "/support" : "/user");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={{ maxWidth: 360, margin: "60px auto" }}>
      <h2>Register</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name}
          onChange={handleChange} required /><br /><br />
        <input name="email" type="email" placeholder="Email" value={form.email}
          onChange={handleChange} required /><br /><br />
        <input name="password" type="password" placeholder="Password (min 6)"
          value={form.password} onChange={handleChange} required /><br /><br />
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="USER">User</option>
          <option value="SUPPORT">Support</option>
        </select><br /><br />
        <button type="submit">Register</button>
      </form>
      <p>Have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}