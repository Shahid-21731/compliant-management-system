import Loader from "../components/Loader";
import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const STATUSES = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];

export default function SupportDashboard() {
  const { user, logout } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [message, setMessage] = useState("");
  const [loading,setLoading]=useState(true);

  const loadComplaints = async () => {
    try {
      const { data } = await api.get("/complaints");
      setComplaints(data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not load complaints");
    } finally{
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const changeStatus = async (id, status) => {
    setMessage("");
    try {
      await api.patch(`/complaints/${id}/status`, { status });
      setMessage("Status updated");
      loadComplaints();
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not update status");
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "30px auto", padding: "0 16px" }}>
      {loading && <Loader text="Loading complaints..."/>}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Support Dashboard: {user.name}</h2>
        <button onClick={logout}>Logout</button>
      </div>

      {message && <p style={{ color: "#0a58ca" }}>{message}</p>}

      <h3>All complaints</h3>
      {!loading && complaints.length === 0 && <p>No complaints yet.</p>}
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>Title</th><th>Raised by</th><th>Category</th>
            <th>Description</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((c) => (
            <tr key={c._id}>
              <td>{c.title}</td>
              <td>{c.user?.name} ({c.user?.email})</td>
              <td>{c.category}</td>
              <td>{c.description}</td>
              <td>
                <select value={c.status} onChange={(e) => changeStatus(c._id, e.target.value)}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}