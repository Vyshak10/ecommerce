import React, { useState, useEffect } from "react";
import OrderService from "../services/order.service";

const Orders = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        OrderService.getMyOrders().then(
            (response) => {
                setOrders(response.data);
            },
            (error) => {
                console.error("Error fetching orders", error);
            }
        );
    }, []);

    return (
        <div className="container">
            <h1>My Orders</h1>
            {orders.length === 0 ? <p>No orders found.</p> : (
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {orders.map((order) => (
                        <div key={order.id} className="card">
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                                <h3>Order #{order.id}</h3>
                                <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                            </div>
                            <p>Status: <span style={{ color: "#fbbf24", fontWeight: "bold" }}>{order.status}</span></p>
                            <p>Total: ${order.totalAmount}</p>
                            <div style={{ marginTop: "1rem", padding: "1rem", background: "rgba(0,0,0,0.2)", borderRadius: "8px" }}>
                                {order.items && order.items.map((item) => (
                                    <div key={item.id}>
                                        {item.product.name} x {item.quantity}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Orders;
