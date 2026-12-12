import {useState} from "react";
export default function PasswordInput({
    value,
    onChange,
    name="password",
    placeholder="Password",
}) {
    const [show,setShow]=useState(false);
    return(
        <div className="password-wrap">
            <input 
            name={name}
            type={show ? "text":"password"}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required
            />
            <button
            type="button"
            className="toggle-btn"
            onClick={()=>setShow(!show)}
            aria-label={show ? "Hide password": "SHow password"}
            >
                {show?"Hide" :"Show"}
                </button>

        </div>
    );
}