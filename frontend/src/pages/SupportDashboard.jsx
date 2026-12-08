import{useAuth} from "../context/AuthContext";
export default function SupportDashboard(){
    const {user,logout}=useAuth();
    return(
        <div>
            <h2>Support Dashboard: {user.name}</h2>
            <button onClick={logout}>Logout</button>
        </div>
    );
}