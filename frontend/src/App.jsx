import {useEffect} from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import SupportDashboard from "./pages/SupportDashboard";

export default function App() {

  useEffect(()=>{
    const base=(import.meta.env.VITE_API_URL || "").replace(/\/api\/?$/,"");
    if (base) fetch(base, {mode:"no-cors"}).catch(() => {});

  }, []);
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/user" element={
            <ProtectedRoute role="USER"><UserDashboard /></ProtectedRoute>
          } />
          <Route path="/support" element={
            <ProtectedRoute role="SUPPORT"><SupportDashboard /></ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}