import {useState}from "react";
import{useNavigate,Link}from "react-router-dom";
import api from "../api/axios";
import {useAuth} from "../context/AuthContext";
import PasswordInput from "../components/PasswordInput";
import Loader from "../components/Loader";
import LogoButton from "../components/LogoButton";


export default function Login(){
    const [form,setForm]=useState({email:"",password:""});
    const [error,setError]=useState("");
    const [loading,setLoading]=useState(false);
    const {loginUser}=useAuth();
    const navigate=useNavigate();

    const handleChange=(e)=>
        setForm({...form,[e.target.name]: e.target.value});

    const handleSubmit=async (e) =>{
        e.preventDefault();
        setError("");
        setLoading(true);
        try{
            const {data}=await api.post("/auth/login",form);
            loginUser(data);
            navigate(data.user.role==="SUPPORT" ? "/support":"/user");

        } catch(err){
            setError(err.response?.data?.message || "Login Failed");

        } finally{
          setLoading(false);
        }
    };
return (
    <div style={{ maxWidth: 360, margin: "60px auto", padding: "0 16px" }}>
      {loading && <Loader text="Signing you in..." />}
      <div className="auth-logo"><LogoButton size={52}/></div>
      <h2>Login</h2>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="field">
          <input name="email" type="email" placeholder="Email"
          value={form.email} onChange={handleChange} required />
        </div>
        <div className="field">
          <PasswordInput value={form.password} onChange={handleChange} />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Signing in...":"Login"}
        </button>
        </form>
        <p>No account? <Link to="/register"> Register </Link></p>
        
        
    </div>
  );
} 