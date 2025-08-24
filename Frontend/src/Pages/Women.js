import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './Women.css';

const Women = ({ addToCart, cartCount }) => {
  const [perfumes, setPerfumes] = useState([]); // State to store fetched perfumes data
  const [selectedProduct, setSelectedProduct] = useState(null);

  const fetchPerfumes = async () => {
    try {
      //const response = await axios.get('http://localhost:5000/api/perfumes/get/all');
      const response = await axios.get('http://localhost:5000/api/perfumes/get/all?target_gender=women');
      console.log("This is response : ",response.data); // API endpoint to fetch perfumes
      setPerfumes(response.data); // Store data in state
    } catch (error) {
      console.error("Error fetching perfumes:", error);
    }
  };

  // Fetch perfumes data from the backend API
  useEffect(() => {
    

    fetchPerfumes();
  }, []); // Empty dependency array ensures it runs once when the component mounts

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const ProductCard = ({ product, onClick }) => {

    if (!product) {
      return <div>Loading...</div>; // fallback if product is undefined
    }
  
    return (
      <div className="product-card" onClick={onClick}>
        <img src={`${product.image_url}`} alt={product.name || "Perfume"} />
        <h3><em>{product.name || "Unnamed Perfume"}</em></h3>
      </div>
    );
  };
  

  return (
    <div className="women-page">
      {/* Half-Screen Video Hero */}
      <div className="video-section-half">
        <video autoPlay loop muted className="hero-video-half">
          <source src="/videos/v9.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay-half">
          <h1>WOMEN PERFUME COLLECTION</h1>
        </div>
      </div>
      <Link to="/cart" className="cart">Cart ({cartCount})</Link>

      {/* Products start with some gap after video */}
      <div className="custom-layout">
  {/* First Row - 2 Products */}
  <div className="row-2">
    {perfumes.slice(0, 2).map((product, idx) => (
      <ProductCard key={idx} product={product} onClick={() => setSelectedProduct(product)} />
    ))}
  </div>

  {/* Second Row - 2 Products */}
  <div className="row-2">
    {perfumes.slice(2, 4).map((product, idx) => (
      <ProductCard key={idx} product={product} onClick={() => setSelectedProduct(product)} />
    ))}
  </div>

  {/* Third Row - 2 Products */}
  <div className="row-2">
    {perfumes.slice(4, 6).map((product, idx) => (
      <ProductCard key={idx} product={product} onClick={() => setSelectedProduct(product)} />
    ))}
  </div>

  {/* Fourth Row - 2 Products */}
  <div className="row-2">
    {perfumes.slice(6, 8).map((product, idx) => (
      <ProductCard key={idx} product={product} onClick={() => setSelectedProduct(product)} />
    ))}
  </div>

  {/* Fifth Row - 2 Products */}
  <div className="row-2">
    {perfumes.slice(8, 10).map((product, idx) => (
      <ProductCard key={idx} product={product} onClick={() => setSelectedProduct(product)} />
    ))}
  </div>
</div>


      {/* Display Product Details if Selected */}
{selectedProduct && (
  <div className="detail-panel show">
    <div className="left-info">
      <div className="left-content">
        <div className="left-text">
          <h2><em>{selectedProduct.name}</em></h2>
          <p><em>{selectedProduct.perfume_des}</em></p>
          <div className="price">Price: ₹{selectedProduct.price}</div>
          <p className="allergy-line">Allergy: <strong>{selectedProduct.allergens}</strong></p>
          <button className="aesthetic-btn" onClick={() => handleAddToCart(selectedProduct)}>
            Add to Cart
          </button><br /><br />
          <button className="aesthetic-btn" onClick={() => setSelectedProduct(null)}>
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

export default Women;
