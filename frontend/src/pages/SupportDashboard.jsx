import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";
import Loader from "../components/Loader";
import { applyFilters, countByStatus, filterLabel } from "../utils/filters";

const STATUSES = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];

export default function SupportDashboard() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const loadComplaints = async () => {
    try {
      const { data } = await api.get("/complaints");
      setComplaints(Array.isArray(data) ? data : []);
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not load complaints");
    } finally {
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

  const counts = countByStatus(complaints);
  const visible = applyFilters(complaints, filter, search);

  return (
    <div style={{ maxWidth: 1000, margin: "20px auto", padding: "0 16px" }}>
      <Header
        title={`Support Dashboard: ${user.name}`}
        filter={filter}
        onFilter={setFilter}
        counts={counts}
      />
      {loading && <Loader text="Loading complaints..." />}

      {message && <p className="msg">{message}</p>}

      <h3>All complaints</h3>
      <div className="toolbar">
        <input
          className="search-input"
          type="search"
          placeholder="Search by title, user, email, category or description..."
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

      {visible.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Raised by</th>
                <th>Category</th>
                <th>Description</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((c) => (
                <tr key={c._id}>
                  <td>{c.title}</td>
                  <td>{c.user?.name} ({c.user?.email})</td>
                  <td>{c.category}</td>
                  <td>{c.description}</td>
                  <td>
                    <select value={c.status}
                      onChange={(e) => changeStatus(c._id, e.target.value)}>
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}