import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import PasswordInput from "../components/PasswordInput";
import Loader from "../components/Loader";
import LogoButton from "../components/LogoButton";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "USER" });
  const [error, setError] = useState("");
  const [loading,setLoading]= useState("");
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", form);
      loginUser(data);
      navigate(data.user.role === "SUPPORT" ? "/support" : "/user");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally{
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 360, margin: "60px auto", padding: "0 16px" }}>
      {loading && <Loader text="Creating your account..."/>}
      <div className="auth-logo"><LogoButton size={52}/></div>
      <h2>Register</h2>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="field">
          <input name="name" placeholder="Name" value={form.name}
            onChange={handleChange} required />
        </div>

        <div className="field">
          <input name="email" type="email" placeholder="Email" value={form.email}
            onChange={handleChange} required />
        </div>

        <div className="field">
          <PasswordInput value={form.password} onChange={handleChange}
            placeholder="Password (min 6)" />
        </div>

        <div className="field">
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="USER">User</option>
            <option value="SUPPORT">Support</option>
          </select>
        </div>

        <button type="submit" diabled={loading}>
          {loading ? "Creating...":"Register"}
        </button>
      </form>
      <p>Have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}