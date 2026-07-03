import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = () => {

        // Get user from localStorage
        const storedUser = JSON.parse(
            localStorage.getItem("user")
        );

        console.log("Stored User:", storedUser);
        console.log("Entered Email:", email);
        console.log("Entered Password:", password);

        // Check if account exists
        if (!storedUser) {
            alert("No account found. Please create an account first.");
            return;
        }

        // Validate login
        if (
            storedUser.email === email &&
            storedUser.password === password
        ) {

            alert("Login Successful!");

            navigate("/dashboard");

        } else {

            alert("Invalid Email or Password");
        }
    };

    return (

        <div className="auth-container">

            <div className="mobile-card">

                <h1 className="title">
                    Welcome Back
                </h1>

                <p className="subtitle">
                    Sign in to continue
                </p>

                <input
                    className="input"
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />

                <input
                    className="input"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <button
                    className="btn"
                    onClick={login}
                >
                    Login
                </button>

                <div className="bottom">
                    Don't have an account?
                    <span
                        style={{
                            color: "#2563EB",
                            cursor: "pointer",
                            marginLeft: "5px",
                            fontWeight: "600"
                        }}
                        onClick={() =>
                            navigate("/register")
                        }
                    >
                        Register
                    </span>
                </div>

            </div>

        </div>
    );
}

export default Login;