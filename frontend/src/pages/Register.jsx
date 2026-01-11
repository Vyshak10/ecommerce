import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthService from "../services/auth.service";

const Register = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [successful, setSuccessful] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage("");
        setSuccessful(false);

        try {
            await AuthService.register(username, email, password);
            setSuccessful(true);
            setMessage("Registration successful! Please login.");
            setTimeout(() => navigate("/login"), 2000);
        } catch (error) {
            const resMessage =
                (error.response &&
                    error.response.data &&
                    error.response.data.message) ||
                error.message ||
                error.toString();

            setMessage(resMessage);
            setSuccessful(false);
        }
    };

    return (
        <div className="container auth-form">
            <div className="card">
                <h2 style={{ textAlign: "center" }}>Sign Up</h2>
                <form onSubmit={handleRegister}>
                    {!successful && (
                        <>
                            <div>
                                <label>Username</label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label>Email</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label>Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    minLength="6"
                                />
                            </div>
                            <button type="submit" style={{ width: "100%", marginTop: "1rem" }}>Sign Up</button>
                        </>
                    )}
                    {message && (
                        <div style={{ marginTop: "1rem", color: successful ? "green" : "red", textAlign: "center" }}>
                            {message}
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default Register;
