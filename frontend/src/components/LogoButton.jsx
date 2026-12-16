import Logo from "./Logo";
export default function LogoButton({size=34}) {
    return(
        <button 
        type="button"
        className="logo-btn"
        onClick={()=> window.location.reload()}
        aria-label="CaseDesk, refresh the page"
        title="Refresh"
        >
            <Logo size={size} />
        </button>
    );
}