import {useState}from "react";
import{useNavigate,Link}from "react-router-dom";
import api from "../api/axios";
import {useAuth} from "../context/AuthContext";

export default function Login(){
    const [form,setForm]=useState({email:"",password:""});
    const [error,setError]=useState("");
    const {loginUser}=useAuth();
    const navigate=useNavigate();

    const handleChange=(e)=>
        setForm({...form,[e.target.name]: e.target.value});

    const handleSubmit=async (e) =>{
        e.preventDefault();
        setError("");
        try{
            const {data}=await api.post("/auth/login",form);
            loginUser(data);
            navigate(data.user.role==="SUPPORT" ? "/support":"/user");

        } catch(err){
            setError(err.response?.data?.message || "Login Failed");

        }
    };
return (
    <div style={{ maxWidth: 360, margin: "60px auto" }}>
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input name="email" type="email" placeholder="Email"
          value={form.email} onChange={handleChange} required /><br /><br />
        <input name="password" type="password" placeholder="Password"
          value={form.password} onChange={handleChange} required /><br /><br />
        <button type="submit">Login</button>
      </form>
      <p>No account? <Link to="/register">Register</Link></p>
    </div>
  );
}