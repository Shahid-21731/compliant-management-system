import {createContext,useContext,useState}from "react";
const AuthContext=createContext();

export const AuthProvider=({children})=>{
    const[user,setUser]=useState(()=>{
        const saved=localStorage.getItem("user");
        return saved ? JSON.parse(saved):null;

    });
    const loginUser=(data)=>{
        localStorage.setItem("token",data.token);
        localStorage.setItem("user",JSON.stringify(data.user));
        setUser(data.user);

    };
    const logout=()=>{
        localStorage.removeItem("token");
        locakStorage.removeItem("user");
        setUser(null);
    };
    return(
        <AuthContext.Provider value={{usewr,loginUser,logout}}>
            {childern}
        </AuthContext.Provider>
    );
};