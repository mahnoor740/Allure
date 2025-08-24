import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './men.css';

const Men = ({ addToCart, cartCount }) => {
  const [perfumes, setPerfumes] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const fetchPerfumes = async () => {
        try {
          const response = await axios.get('http://localhost:5000/api/perfumes/get/all?gender=Men');
          console.log("Men perfumes fetched:", response.data);  // 🔍 Debug
          setPerfumes(response.data);
        } catch (error) {
          console.error("Error fetching men's perfumes:", error);
        }
      };
  
    fetchPerfumes();
  }, []);
  

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const ProductCard = ({ product, onClick }) => {
    return (
      <div className="product-card" onClick={onClick}>
        <img src={product.image_url} alt={product.name} />
        <h3 style={{ color: 'black' }}>
      <em>{product.name}</em>
  </h3>

      </div>
    );
  };

  return (
    <div className="men-page">
      <div className="video-section-half">
        <video autoPlay loop muted className="hero-video-half">
          <source src="/videos/men1.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay-half">
          <h1>MEN PERFUME COLLECTION</h1>
        </div>
      </div>

      <Link to="/cart" className="cart">Cart ({cartCount})</Link>

      <div className="custom-layout">
        {Array.from({ length: Math.ceil(perfumes.length / 2) }).map((_, rowIndex) => (
          <div className="row-2" key={rowIndex}>
            {perfumes.slice(rowIndex * 2, rowIndex * 2 + 2).map((product, idx) => (
              <ProductCard
                key={idx}
                product={product}
                onClick={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="mdetail-panel show">
          <div className="mleft-info">
            <div className="mleft-content">
              <div className="mleft-text">
                <h2><em>{selectedProduct.name}</em></h2>
                <p><em>{selectedProduct.perfume_des}</em></p>
                <div className="price">Price: ₹{selectedProduct.price}</div>
                <p className="allergy-line">
                  Allergy: <strong>{selectedProduct.allergens}</strong>
                </p>
                <button className="maesthetic-btn" onClick={() => handleAddToCart(selectedProduct)}>
                  Add to Cart
                </button>
                <br /><br />
                <button className="maesthetic-btn" onClick={() => setSelectedProduct(null)}>
                  Go Back
                </button>
              </div>

              <div className="left-img">
                <img src={selectedProduct.image_url} alt={selectedProduct.name} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Men;
