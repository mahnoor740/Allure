
import React, { useState, useEffect } from "react";
import "./Cart.css";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [user, setUser] = useState({
    name: "",
    address: "",
    phone: "",
    email: "",
    password: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("");
  const [allergenWarning, setAllergenWarning] = useState(false);
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
  }, []);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const isValidPhone = (phone) => /^[0-9]{10,15}$/.test(phone); // Phone validation function

  const generateTrackingNumber = () => {
    const prefix = "TRK";
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    return `${prefix}${randomNum}`;
  };

  const handleDispatch = async () => {
    if (!user.name || !user.address || !user.phone || !user.email || !paymentMethod) {
      alert("Please fill all your details and select a payment method.");
      return;
    }
  
    if (!isValidPhone(user.phone)) {
      setError("Phone number must be between 10 and 15 digits.");
      return;
    }
  
    setError("");

    console.log("PErfume:", cartItems);
  
    try {
      // 1. Save user to DB
      const userResponse = await fetch("http://localhost:5000/api/users/add/new", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
  
      if (!userResponse.ok) throw new Error("Failed to save user.");
      const savedUser = await userResponse.json();
      console.log("Saved User:", savedUser);
  
      // 2. Prepare order details
      const trackingNumber = generateTrackingNumber();
      const totalAmount = (parseFloat(totalPrice) + 170).toFixed(2);
      const orderData = {
        user_id: savedUser.user_id,
        total_amount: totalAmount,
        status: "Pending",
        payment_method: paymentMethod,
        shipping_address: user.address,
        shipping_cost: "170",
        tracking_number: trackingNumber,
      };
  
      // 3. Save order to DB
      const orderResponse = await fetch("http://localhost:5000/api/orders/add/new", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });
  
      if (!orderResponse.ok) throw new Error("Failed to place order.");
      const savedOrder = await orderResponse.json();
      console.log("Saved Order:", savedOrder);
  
      // 4. Create order items linked to the saved order
      const orderItems = cartItems.map((item) => ({
        order_id: savedOrder.order_id,
        perfume_id: item.perfume_id,
        request_id: null,
        quantity: item.quantity || 1,
        unit_price: parseFloat(item.price) || 0,
        subtotal: parseFloat(item.price) * (item.quantity || 1),
      }));
  
      console.log("Order Items:", orderItems);
  
      // 5. Save order items to DB
      const orderItemsResponse = await fetch("http://localhost:5000/api/orders/order_items/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderItems),
      });
  
      console.log("Order Items Response:", orderItemsResponse);
      if (!orderItemsResponse.ok) throw new Error("Failed to save order items.");
  
      // 6. Cleanup
      localStorage.removeItem("cart");
      setCartItems([]);
      alert("Order placed successfully!");
      setDropdownOpen(false);
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Please try again.");
    }
  };
  

  const clearCart = () => {
    localStorage.removeItem("cart");
    setCartItems([]);
  };

  const totalPrice = cartItems.reduce((total, item) => total + parseFloat(item.price), 0).toFixed(2);

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>No items added</p>
      ) : (
        <ul>
          {cartItems.map((item, i) => (
            <li key={i}>
              <img src={item.image_url} alt={item.name} />
              <div>
                <p>{item.name}</p>
                <p>${item.price}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {allergenWarning && (
        <div className="allergen-warning">
          <p><strong>Warning:</strong> Some items may contain allergens. Please check before ordering.</p>
        </div>
      )}

      <div className="total-bar">
        <p><strong>Items Total: ${totalPrice}</strong></p>
        <p><strong>Shipping Cost: $170</strong></p>
        <p><strong>Final Total: ${(parseFloat(totalPrice) + 170).toFixed(2)}</strong></p>
      </div>

      {/* User Details Section */}
      <div className="user-details-section">
        <button 
          className="toggle-dropdown-btn"
          onClick={() => setDropdownOpen(!isDropdownOpen)}
        >
          {isDropdownOpen ? "Hide Details" : "Enter Your Details"}
        </button>

        {isDropdownOpen && (
          <div className="dropdown-content">
            <input name="name" placeholder="Name" value={user.name} onChange={handleInput} />
            <input name="address" placeholder="Address" value={user.address} onChange={handleInput} />
            <input 
              name="phone" 
              placeholder="Phone" 
              value={user.phone} 
              onChange={handleInput} 
            />
            {error && <p className="error">{error}</p>} {/* Display error message if phone is invalid */}
            <input name="email" placeholder="Email" value={user.email} onChange={handleInput} />

            <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
              <option value="">Select Payment Method</option>
              <option value="Credit Card">Credit Card</option>
              <option value="PayPal">PayPal</option>
              <option value="Alfalah">Alfalah</option>
              <option value="HBL">HBL</option>
              <option value="Cash on Delivery">Cash on Delivery</option>
            </select>
          </div>
        )}
      </div>

      {cartItems.length > 0 && (
        <button onClick={handleDispatch}>Dispatch Order</button>
      )}

      {cartItems.length > 0 && (
        <button className="clear-cart" onClick={clearCart}>
          Clear Cart
        </button>
      )}
    </div>
  );
};

export default Cart;
