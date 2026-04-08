import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        // Add images + rating manually
        const enhanced = data.map((p, i) => ({
          ...p,
          image: [
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
          ][i % 2],
          rating: (4 + Math.random()).toFixed(1)
        }));
        setProducts(enhanced);
      });
  }, []);

  return (
    <div className="container">
      <h1 className="title">🛒 DevOps Store</h1>

      <div className="grid">
        {products.map(p => (
          <div className="card" key={p.id}>
            
            <img src={p.image} alt={p.name} className="product-img" />

            <div className="card-body">
              <h2>{p.name}</h2>

              <p className="rating">⭐ {p.rating}</p>

              <p className="price">₹{p.price}</p>

              <button className="btn">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
