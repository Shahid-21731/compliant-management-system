import Loader from "../components/Loader";
import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";
import {applyFilters,countByStatus, filterLabel } from "../utils/filters";


export default function UserDashboard() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [feedbackMap, setFeedbackMap] = useState({}); 
  const [form, setForm] = useState({ title: "", description: "", category: "General" });
  const [message, setMessage] = useState("");
  const [feedbackFor, setFeedbackFor] = useState(null);
  const [feedback, setFeedback] = useState({ rating: 5, comment: "" });
  const [loading,setLoading] = useState(true);
  const [filter,setFilter]=useState("ALL");
  const [search,setSearch] = useState("");


  const loadComplaints = async () => {
    try {
      const { data } = await api.get("/complaints/my");
      setComplaints(Array.isArray(data) ? data : []);
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not load complaints");
    } finally{
      setLoading(false);
    }
  };

  const loadFeedback = async () => {
    try {
      const { data } = await api.get("/feedback/my");
      const map = {};
      data.forEach((f) => {
        map[String(f.complaint)] = f;
      });
      setFeedbackMap(map);
    } catch {
     
    }
  };

  useEffect(() => {
    loadComplaints();
    loadFeedback();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitComplaint = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await api.post("/complaints", form);
      setForm({ title: "", description: "", category: "General" });
      setMessage("Complaint submitted");
      setFilter("ALL");
      setSearch("");
      loadComplaints();
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not submit complaint");
    }
  };

  const submitFeedback = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await api.post("/feedback", {
        complaintId: feedbackFor,
        rating: Number(feedback.rating),
        comment: feedback.comment,
      });
      setMessage("Feedback submitted. Thank you!");
      setFeedbackFor(null);
      setFeedback({ rating: 5, comment: "" });
      loadFeedback(); 
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not submit feedback");
      if (err.response?.status === 409) {
        setFeedbackFor(null);
        loadFeedback();
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const counts=countByStatus(complaints);
  const visible=applyFilters(complaints,filter,search);


  return (
    <div style={{ maxWidth: 800, margin: "30px auto", padding: "0 16px" }}>
      <Header 
      title={`User Dashboard: ${user.name}`}
      filter={filter}
      onFilter={setFilter}
      counts={counts}
       />
      {loading && <Loader text="Loading complaints..."/>}

      {message && <p style={{ color: "#0a58ca" }}>{message}</p>}

      <h3>Raise a complaint</h3>
      <form onSubmit={submitComplaint}>
        <div className="field">
          <input name="title" placeholder="Title" value={form.title}
            onChange={handleChange} required />
        </div>
        <div className="field">
          <textarea name="description" placeholder="Describe the problem" rows={3}
            value={form.description} onChange={handleChange} required />
        </div>
        <select name="category" value={form.category} onChange={handleChange}>
          <option>General</option>
          <option>Network</option>
          <option>Billing</option>
          <option>Service</option>
        </select>{" "}
        <button type="submit">Submit complaint</button>
      </form>

       <h3>My complaints</h3>
      <div className="toolbar">
        <input
          className="search-input"
          type="search"
          placeholder="Search by title, description or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="filter-chip">
          {filterLabel(filter)} · {visible.length}
        </span>
        {(filter !== "ALL" || search) && (
          <button type="button" onClick={() => { setFilter("ALL"); setSearch(""); }}>
            Clear
          </button>
        )}
      </div>

      {!loading && complaints.length === 0 && <p>No complaints yet.</p>}
      {!loading && complaints.length > 0 && visible.length === 0 && (
        <p>No complaints match your filter or search.</p>
      )}

      {visible.map((c) => {
        const given = feedbackMap[c._id];
        return (
          <div key={c._id} className="card">
            <strong>{c.title}</strong> [{c.category}]{" "}
            <span className={`badge badge-${c.status}`}>{c.status}</span>
            <p>{c.description}</p>

            {c.status !== "CLOSED" && (
              <p className="hint">Feedback opens once this complaint is CLOSED.</p>
            )}

            {c.status === "CLOSED" && given && (
              <div className="feedback-done">
                ✓ Feedback submitted: {given.rating}/5
                {given.comment ? ` — "${given.comment}"` : ""}
              </div>
            )}

            {c.status === "CLOSED" && !given && feedbackFor !== c._id && (
              <button onClick={() => setFeedbackFor(c._id)}>Give feedback</button>
            )}

            {feedbackFor === c._id && !given && (
              <form onSubmit={submitFeedback}>
                Rating:{" "}
                <select value={feedback.rating}
                  onChange={(e) => setFeedback({ ...feedback, rating: e.target.value })}>
                  {[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}
                </select>
                <div className="field" style={{ marginTop: 10 }}>
                  <textarea placeholder="Comment (optional)" rows={2} value={feedback.comment}
                    onChange={(e) => setFeedback({ ...feedback, comment: e.target.value })} />
                </div>
                <button type="submit">Send feedback</button>{" "}
                <button type="button" onClick={() => setFeedbackFor(null)}>Cancel</button>
              </form>
            )}
          </div>
        );
      })}
    </div>
  );
}