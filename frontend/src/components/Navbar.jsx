import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthService from "../services/auth.service";

const Navbar = () => {
    const [currentUser, setCurrentUser] = useState(undefined);
    const navigate = useNavigate();

    useEffect(() => {
        const user = AuthService.getCurrentUser();
        if (user) {
            setCurrentUser(user);
        }
    }, []);

    const logOut = () => {
        AuthService.logout();
        setCurrentUser(undefined);
        navigate("/login");
        window.location.reload(); // Quick reset of state
    };

    return (
        <nav className="navbar">
            <Link to="/" style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#3b82f6" }}>
                E-Shop
            </Link>
            <div className="nav-links">
                <Link to="/home">Products</Link>

                {currentUser ? (
                    <>
                        <Link to="/cart">Cart</Link>
                        <Link to="/orders">My Orders</Link>
                        <button onClick={logOut} style={{ padding: "0.4em 0.8em", fontSize: "0.9em", backgroundColor: "#ef4444" }}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
