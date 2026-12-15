import{useEffect,useState} from "react";
export default function Loader({text="Loading..."}) {
    const [slow,setSlow]=useState(false);
    useEffect(() => {
        const timer=setTimeout(()=>setSlow(true),400);
        return ()=>clearTimeout(timer);
    },[]);

    return(
        <div className="loader-overlay" role="status" aria-live="polite">
            <div className="loader-box">
                <div className="spinner"/>
                <p className="loader-text">{text}</p>
                {slow && (
                    <p className="loader-slow">
                        Server is waking up. The first request can take up to a minute...
                    </p>
                )}
            </div>
        </div>
    );
}