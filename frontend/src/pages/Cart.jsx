import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import OrderService from "../services/order.service";

const Cart = () => {
    const [cart, setCart] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
        setCart(savedCart);
    }, []);

    const removeFromCart = (productId) => {
        const newCart = cart.filter(item => item.id !== productId);
        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
    };

    const checkout = async () => {
        try {
            const items = cart.map(item => ({
                productId: item.id,
                quantity: item.quantity
            }));
            await OrderService.createOrder(items);
            localStorage.removeItem("cart");
            setCart([]);
            alert("Order placed successfully!");
            navigate("/orders");
        } catch (error) {
            console.error("Checkout failed", error);
            alert("Checkout failed. Please try again.");
        }
    };

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <div className="container">
            <h1>Shopping Cart</h1>
            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div className="card">
                    {cart.map((item) => (
                        <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.1)", padding: "1rem 0" }}>
                            <div>
                                <h3>{item.name}</h3>
                                <p>Quantity: {item.quantity} x ${item.price}</p>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} style={{ backgroundColor: "#ef4444" }}>Remove</button>
                        </div>
                    ))}
                    <div style={{ marginTop: "2rem", textAlign: "right" }}>
                        <h2>Total: ${total.toFixed(2)}</h2>
                        <button onClick={checkout} style={{ fontSize: "1.2rem", padding: "0.8rem 2rem", marginTop: "1rem" }}>
                            Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
