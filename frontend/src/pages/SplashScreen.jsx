import { useNavigate } from "react-router-dom";

function Splash() {

    const navigate = useNavigate();

    return (

        <div
            style={{
                height: "100vh",
                background:
                    "linear-gradient(135deg,#0F172A,#1E3A8A)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
                color: "white"
            }}
        >

            <h1 style={{fontSize:"60px"}}>
                
            </h1>

            <h1>
                Smart Exam Navigator
            </h1>

            <p>
                AI Based Exam Travel Assistant
            </p>

            <button
                onClick={() => navigate("/welcome")}
                style={{
                    padding:"15px 40px",
                    borderRadius:"30px",
                    border:"none",
                    background:"#06B6D4",
                    color:"white",
                    fontSize:"18px"
                }}
            >
                Get Started
            </button>

        </div>
    );
}

export default Splash;