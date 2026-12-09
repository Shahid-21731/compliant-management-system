import {useEffect, useState} from "react"
import api from "../api/axios";
import {useAuth} from "../context/AuthContext";

export default function UserDashboard(){
  const {user,logout}=useAuth();
  const [complaints,setComplaints]=useState([]);
  const [form,setForm]=useState({title:"",description:"",category:"General"});
  const [message,setMessage]=useState("");
  const [feedbackFor, setFeedbackFor]=useState({rating:5,comment:""});

  const loadComplaints = async () => {
    try {
      const { data } = await api.get("/complaints/my");
      setComplaints(data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not load complaints");
    }
  };

  useEffect(()=>{
    loadComplaints();
  },[]);
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitComplaint=async(e)=>{
    e.preventDefault();
    setMessage("");
    try{
    await api.post("/complaints",form);
    setForm({title:"",description:"",categroy:"General"});
    setMessage("Compliant submitted");
    loadCompliants();

  } catch (err){
    setMessage(err.response?.data?.message || "Could not submit complaint");

  }
  };

  const submitFeedback=async (e) =>{
    e,preventDefault();
    setMessage("");
    try{
      await api.post("/feedback",{
        complaintId:feedbackFor,
        ratting:Number (feedback.rating),
        comment:feedback.comment,
      });
      setMessage("Feedback submitted. Thank you!");
      setFeedbackFor(null);
      setFeedbackFor({rating:5,comment:""});

    } catch(err){
      setMessage(err.response?.data?.message || "COuld not submit feedback");

    }
  };

  return (
    <div style={{maxwidth:800,margin:"30px auto",padding:"0 16px"}}>
      <div style={{display:"flex",justifyContent: "Space-between"}}>
        <h2>User Dashboard:{user.name}</h2>
        <button onClick={(logout)}>Logout</button>
      </div>
      {message && <p style={{color:"#0a58ca"}}>{message}</p>}
      <h3>Raise a complaint</h3>
      <form onSubmit={submitComplaint}>
        <input name="title" placeholder="Title" value={form.title}
        onChange={handleCHange} required /><br />
        <textarea name="description" placeholder="Describe the problem" rows={3}
        value={form.description} onChange={handleCHange} required /><br /><br />
        <select name="category" value={form.category} onCHange={handleChange}>
          <option>General</option>
          <option>Network</option>
          <option>Billing</option>
          <option>Service</option>

        </select>{" "}

        <button type="submit">Submit complaint</button>

      </form>
      <h3>My complaints</h3>
      {complaints.length === 0&& <p>No complaints yet.</p>}
      {complaints.map((c)=>(
        <div key={c._id} style={{border:"1px solid #ccc", padding:12, marginBottom:10 }}>
          <strong>{c.title}</strong> [{c.category}] &mdash; <b>{c.status}</b>
          <p>{c.description}</p>

          {}
            {c.status==="CLOSED" && feedbackFor !==c._id && (
              <button onClick={()=> setFeedbackFor(c._id)}>Give feedback</button>

            )}

            { feedbackFor === c._id && (
              <form onSubmit={submitFeedback}>
                Rating:{""}
                <selelct value={feedback.rating}
                onChange={(e)=>setFeedbackFor({...feedback,comment:e.target.value})} /><br /> 
                <button type="submit">Send Feedback</button>{""}
                <button type="button" onClick={()=>setFeedbackFor(null)}>Cancel</button>

              </form>
            )}
            </div>
      ))}
    </div>
  );
}