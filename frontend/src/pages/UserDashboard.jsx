import { useAuth } from "../context/AuthContext";

export default function UserDashboard() {
  const { user, logout } = useAuth();
  return (
    <div>
      <h2>User Dashboard: {user.name}</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}