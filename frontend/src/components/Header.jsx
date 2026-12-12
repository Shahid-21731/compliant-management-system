import {useEffect,useRef,useState} from "react";
import {useAuth} from "../context/AuthContext";

export default function Header({title}) {
    const {user, logout}=useAuth();
    const [open,setOpen]= useState(false);
    const menuRef=useRef(null);

    useEffect(()=>{
        const close=(e) =>{
            if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);

        };
        document.addEventListener("mousedown",close);
        return () => document.removeEventListener("mousedown",close);

    }, []);
    return(
        <div className="app-header">
            <h2>{title}</h2>
            <div className="menu" ref={menuRef}>
                <button
                type="button"
                className="dots-btn"
                onClick={()=> setOpen (!open)}
                aria-label="Menu"
                >
                    ⋮
                </button>
                {open && (
                    <div className="menu-dropdown">
                        <div className="menu-user">
                            {user.name}
                            <small>{user.role}</small>
                            </div><button type="button" className="menu-item" onClick={logout}>
                                Logout
                            </button>
                            </div>
                )}
            </div>
        </div>
    );

}