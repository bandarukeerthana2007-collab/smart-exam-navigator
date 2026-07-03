import "../styles/auth.css";
import { useNavigate } from "react-router-dom";

function Welcome() {

    const navigate = useNavigate();

    return (

        <div className="auth-container">

            <div className="mobile-card">

                <div className="logo">
                    
                                    </div>

                <div
                    style={{
                        marginTop:"80px"
                    }}
                >

                    <button
                        className="btn"
                        onClick={() =>
                            navigate("/register")
                        }
                    >
                        Sign up
                    </button>

                    <button
                        className="btn"
                        onClick={() =>
                            navigate("/login")
                        }
                    >
                        Login
                    </button>

                </div>

                <div className="bottom">
                    Continue as guest
                </div>

            </div>

        </div>
    );
}

export default Welcome;