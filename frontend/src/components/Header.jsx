import { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import LogoButton from "./LogoButton";
import { FILTERS } from "../utils/filters";

export default function Header({ title, filter, onFilter, counts }) {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const pick = (key) => {
    onFilter(key);
    setOpen(false);
  };

  return (
    <>
      <div className="topbar">
        <LogoButton />
        <div className="menu" ref={menuRef}>
          <button
            type="button"
            className="dots-btn"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            ⋮
          </button>
          {open && (
            <div className="menu-dropdown">
              <div className="menu-user">
                {user.name}
                <small>{user.role}</small>
              </div>

              {onFilter && (
                <>
                  <div className="menu-label">View</div>
                  {FILTERS.map((f) => (
                    <button
                      type="button"
                      key={f.key}
                      className={`menu-item filter-item ${filter === f.key ? "active" : ""}`}
                      onClick={() => pick(f.key)}
                    >
                      <span>{f.label}</span>
                      {counts && <span className="count">{counts[f.key]}</span>}
                    </button>
                  ))}
                  <div className="menu-sep" />
                </>
              )}

              <button type="button" className="menu-item" onClick={logout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
      <h2 className="page-title">{title}</h2>
    </>
  );
}