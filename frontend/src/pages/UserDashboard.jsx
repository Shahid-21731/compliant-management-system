import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function UserDashboard() {
  const { user, logout } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", category: "General" });
  const [message, setMessage] = useState("");
  const [feedbackFor, setFeedbackFor] = useState(null); // id of the complaint being rated
  const [feedback, setFeedback] = useState({ rating: 5, comment: "" });

  const loadComplaints = async () => {
    try {
      const { data } = await api.get("/complaints/my");
      setComplaints(data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not load complaints");
    }
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitComplaint = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await api.post("/complaints", form);
      setForm({ title: "", description: "", category: "General" });
      setMessage("Complaint submitted");
      loadComplaints(); // re-fetch so the list always reflects the database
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
    } catch (err) {
  const msg = err.response?.data?.message || "Could not submit feedback";
  setMessage(msg);
  if (err.response?.status === 409) {
    setFeedbackFor(null); 
  }
  window.scrollTo({ top: 0, behavior: "smooth" }); 
}
  };

  return (
    <div style={{ maxWidth: 800, margin: "30px auto", padding: "0 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>User Dashboard: {user.name}</h2>
        <button onClick={logout}>Logout</button>
      </div>

      {message && <p style={{ color: "#0a58ca" }}>{message}</p>}

      <h3>Raise a complaint</h3>
      <form onSubmit={submitComplaint}>
        <input name="title" placeholder="Title" value={form.title}
          onChange={handleChange} required /><br /><br />
        <textarea name="description" placeholder="Describe the problem" rows={3}
          value={form.description} onChange={handleChange} required /><br /><br />
        <select name="category" value={form.category} onChange={handleChange}>
          <option>General</option>
          <option>Network</option>
          <option>Billing</option>
          <option>Service</option>
        </select>{" "}
        <button type="submit">Submit complaint</button>
      </form>

      <h3>My complaints</h3>
      {complaints.length === 0 && <p>No complaints yet.</p>}
      {complaints.map((c) => (
        <div key={c._id} style={{ border: "1px solid #ccc", padding: 12, marginBottom: 10 }}>
          <strong>{c.title}</strong> [{c.category}] &mdash; <b>{c.status}</b>
          <p>{c.description}</p>

          {/* Frontend convenience only: the BACKEND enforces the real rule */}
          {c.status === "CLOSED" && feedbackFor !== c._id && (
            <button onClick={() => setFeedbackFor(c._id)}>Give feedback</button>
          )}

          {feedbackFor === c._id && (
            <form onSubmit={submitFeedback}>
              Rating:{" "}
              <select value={feedback.rating}
                onChange={(e) => setFeedback({ ...feedback, rating: e.target.value })}>
                {[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}
              </select><br /><br />
              <textarea placeholder="Comment (optional)" rows={2} value={feedback.comment}
                onChange={(e) => setFeedback({ ...feedback, comment: e.target.value })} /><br />
              <button type="submit">Send feedback</button>{" "}
              <button type="button" onClick={() => setFeedbackFor(null)}>Cancel</button>
            </form>
          )}
        </div>
      ))}
    </div>
  );
}