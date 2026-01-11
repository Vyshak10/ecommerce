import React, { useState, useEffect } from "react";
import ProductService from "../services/product.service";

const Home = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        ProductService.getAllProducts().then(
            (response) => {
                setProducts(response.data);
            },
            (error) => {
                console.log("Error fetching products", error);
            }
        );
    }, []);

    const addToCart = (product) => {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        // Check if item exists
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        alert("Added to cart!");
    };

    return (
        <div className="container">
            <header style={{ margin: "4rem 0", textAlign: "center" }}>
                <h1 style={{ fontSize: "3rem", marginBottom: "0.5rem", background: "linear-gradient(to right, #3b82f6, #8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    Welcome to E-Shop
                </h1>
                <p style={{ fontSize: "1.2rem", color: "#94a3b8" }}>Discover premium products curated just for you.</p>
            </header>
            <div className="product-grid">
                {products.map((product) => (
                    <div key={product.id} className="product-card">
                        <img
                            src={product.imageUrl || "https://via.placeholder.com/300"}
                            alt={product.name}
                            className="product-image"
                        />
                        <h3>{product.name}</h3>
                        <p>{product.description}</p>
                        <footer>
                            <span className="price">${product.price}</span>
                            <button onClick={() => addToCart(product)}>Add to Cart</button>
                        </footer>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
