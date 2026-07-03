import { useNavigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();

    return (
        <div
            style={{
                backgroundColor: "#F8FAFC",
                minHeight: "100vh",
                padding: "30px",
                fontFamily: "Arial"
            }}
        >
            <h1>
                Hello, Keerthana 
            </h1>

            <p>
                Welcome to Smart Exam Navigator
            </p>

            <br />

            <div
                style={{
                    backgroundColor: "white",
                    padding: "25px",
                    borderRadius: "15px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                    width: "350px"
                }}
            >
                <h2>📚 Upcoming Exam</h2>

                <h3>NEET 2027</h3>

                <p>
                     Date: 12 May 2027
                </p>

                <p>
                    Center: ABC Public School
                </p>

                <p>
                     Reporting Time: 8:00 AM
                </p>

                <button
                    onClick={() => navigate("/upload")}
                    style={{
                        backgroundColor: "#2563EB",
                        color: "white",
                        padding: "10px 20px",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer"
                    }}
                >
                    Upload Admit Card
                </button>
            </div>

            <br />

            <div
                style={{
                    display: "flex",
                    gap: "20px"
                }}
            >
                <button
                    onClick={() => navigate("/profile")}
                    style={{
                        padding: "10px 20px"
                    }}
                >
                     Profile
                </button>

                <button
                    style={{
                        padding: "10px 20px"
                    }}
                >
                     History
                </button>

                <button
                    style={{
                        padding: "10px 20px"
                    }}
                >
                     Logout
                </button>
            </div>
        </div>
    );
}

export default Dashboard;