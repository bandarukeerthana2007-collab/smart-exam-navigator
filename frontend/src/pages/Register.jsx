
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

function Register() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const register = () => {

        if (!name || !email || !password) {
            alert("Please fill all fields");
            return;
        }

        const user = {
            name,
            email,
            password
        };

        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );

        alert("Account Created Successfully");

        navigate("/login");
    };

    return (
        <div className="auth-container">

            <div className="mobile-card">

                <h1 className="title">
                    Create Account
                </h1>

                <p className="subtitle">
                    Create your account to continue
                </p>

                <input
                    className="input"
                    placeholder="Name"
                    value={name}
                    onChange={(e) =>
                        setName(e.target.value)
                    }
                />

                <input
                    className="input"
                    placeholder="Email"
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
                    onClick={register}
                >
                    Create Account
                </button>

                <div className="bottom">
                    Already have an account?
                    <a
                        href="/login"
                        style={{
                            marginLeft: "5px"
                        }}
                    >
                        Login
                    </a>
                </div>

            </div>

        </div>
    );
}

export default Register;