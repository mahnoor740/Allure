import React, { useState } from 'react';
import axios from 'axios';
import './custom.css';

const CustomPerfumeRequest = () => {
  const [formData, setFormData] = useState({
    perfume_name: '',
    base_scent_category: '',
    intensity_level: '',
    bottle_style: '',
    customer_instructions: '',
    top_notes: '',
    middle_notes: '',
    base_notes: '',
    bottle_color: '#ffc0cb',
    engraving: '',
    mood: '',
    budget: 500,
    status: 'Draft',
    name: '',
    email: '',
    phone: '',
    address: '',
    payment_method: '',
    password: '00' // ✅ Add password here
  });
  

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const isValidPhone = (phone) => /^[0-9]{10,15}$/.test(phone);

  const handleChange = (e) => {
    const { id, value, type } = e.target;
    setFormData({
      ...formData,
      [id]: type === 'range' ? parseInt(value) : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log(formData);
const { name, email, phone, address, payment_method, budget, bottle_color, password } = formData;
if (!name || !email || !phone || !address || !payment_method || !password) {
  console.log({ name, email, phone, address, payment_method, password });
  alert('Please fill in all required fields.');
  return;
}

    

    if (!isValidPhone(phone)) {
      setError('Phone number must be between 10 and 15 digits.');
      return;
    }

    setError('');

    try {
      // Step 1: Add user
      const userRes = await axios.post('http://localhost:5000/api/users/add/new', {
        name,
        email,
        phone,
        address,
        password // ✅ Send address to API
      });
      const user_id = userRes.data.user_id;

      // Step 2: Add order
      const orderRes = await axios.post('http://localhost:5000/api/orders/add/new', {
        user_id,
        payment_method,
        shipping_address: address,
        total_amount: budget, // Using budget as order total
        status: 'Pending',
        shipping_cost: 160 // Or whatever your logic is
      });
      
      console.log('Order placed:', orderRes.data);      
      const order_id = orderRes.data.order_id;

      // Step 3: Add custom perfume request
      const customPayload = {
        user_id,
        order_id,
        perfume_name: formData.perfume_name,
        base_scent_category: formData.base_scent_category,
        top_notes: formData.top_notes,
        middle_notes: formData.middle_notes,
        base_notes: formData.base_notes,
        bottle_color,
        budget,
        engraving: formData.engraving,
        fragrance_mood: formData.mood,
        intensity_level: formData.intensity_level,
        bottle_style: formData.bottle_style,
        status: formData.status,
        customer_instructions: formData.customer_instructions,
      };

      await axios.post('http://localhost:5000/api/perfumes/custom-requests', customPayload);

      setSubmitted(true);
    } catch (error) {
      console.error('Submission error:', error);
      alert('There was a problem. Try again.');
    }
  };

  return (
    <>
      <video autoPlay loop muted playsInline className="video-bg">
        <source src="/videos/c.mp4" type="video/mp4" />
        Your browser doesn't support the video tag.
      </video>

      <div className="container">
        <h1>Create Your Own Perfume</h1>

        {!submitted ? (
          <form onSubmit={handleSubmit}>
            {/* Perfume Details */}
            <label htmlFor="perfume_name">Perfume Name:</label>
            <input
              type="text"
              id="perfume_name"
              placeholder="Pink Aura"
              maxLength="100"
              required
              value={formData.perfume_name}
              onChange={handleChange}
            />

            <label htmlFor="base_scent_category">Base Scent:</label>
            <select
              id="base_scent_category"
              required
              value={formData.base_scent_category}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="Floral">Floral</option>
              <option value="Woody">Woody</option>
              <option value="Citrus">Citrus</option>
              <option value="Spicy">Spicy</option>
            </select>

            <label htmlFor="top_notes">Top Notes:</label>
            <input
              type="text"
              id="top_notes"
              placeholder="e.g. Bergamot, Orange"
              value={formData.top_notes}
              onChange={handleChange}
            />

            <label htmlFor="middle_notes">Middle Notes:</label>
            <input
              type="text"
              id="middle_notes"
              placeholder="e.g. Rose, Jasmine"
              value={formData.middle_notes}
              onChange={handleChange}
            />

            <label htmlFor="base_notes">Base Notes:</label>
            <input
              type="text"
              id="base_notes"
              placeholder="e.g. Vanilla, Amber"
              value={formData.base_notes}
              onChange={handleChange}
            />

            <label htmlFor="intensity_level">Intensity:</label>
            <select
              id="intensity_level"
              required
              value={formData.intensity_level}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="Light">Light</option>
              <option value="Moderate">Moderate</option>
              <option value="Strong">Strong</option>
            </select>

            <label htmlFor="bottle_style">Bottle Style:</label>
            <select
              id="bottle_style"
              required
              value={formData.bottle_style}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="Vintage">Vintage</option>
              <option value="Modern">Modern</option>
              <option value="Minimalist">Minimalist</option>
            </select>

            <label htmlFor="bottle_color">Bottle Color:</label>
            <input
              type="color"
              id="bottle_color"
              value={formData.bottle_color}
              onChange={handleChange}
            />

            <label htmlFor="engraving">Engraving (optional):</label>
            <input
              type="text"
              id="engraving"
              placeholder="Your name or message"
              value={formData.engraving}
              onChange={handleChange}
            />

            <label htmlFor="mood">Fragrance Mood:</label>
            <select id="mood" value={formData.mood} onChange={handleChange}>
              <option value="">Choose a vibe</option>
              <option value="Romantic">Romantic</option>
              <option value="Fresh">Fresh</option>
              <option value="Mystery">Mystery</option>
              <option value="Power">Power</option>
            </select>

            <label htmlFor="budget">Budget (USD): ${formData.budget}</label>
            <input
              type="range"
              id="budget"
              min="10"
              max="5000"
              value={formData.budget}
              onChange={handleChange}
            />

            <label htmlFor="customer_instructions">Any Extra Notes?</label>
            <textarea
              id="customer_instructions"
              rows="4"
              placeholder="Add anything else..."
              value={formData.customer_instructions}
              onChange={handleChange}
            ></textarea>

            {/* User Details */}
            <hr />
            <h3>Your Details</h3>

            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              placeholder="Your name"
              required
              value={formData.name}
              onChange={handleChange}
            />

            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              placeholder="Your email"
              required
              value={formData.email}
              onChange={handleChange}
            />

            <label htmlFor="phone">Phone:</label>
            <input
              type="tel"
              id="phone"
              placeholder="Your phone number"
              required
              value={formData.phone}
              onChange={handleChange}
            />
            
            {error && <p className="error">{error}</p>}

            <label htmlFor="address">Address:</label> {/* ✅ Address field */}
            <input
              type="text"
              id="address"
              placeholder="Your shipping address"
              required
              value={formData.address}
              onChange={handleChange}
            />

            <label htmlFor="payment_method">Payment Method:</label>
            <select
              id="payment_method"
              required
              value={formData.payment_method}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="Credit Card">Credit Card</option>
              <option value="PayPal">PayPal</option>
              <option value="Alfalah">Alfalah</option>
              <option value="HBL">HBL</option>
              <option value="Cash on Delivery">Cash on Delivery</option>
            </select>

            <button type="submit">Submit Request</button>
          </form>
        ) : (
          <div className="confirmation">
            <h2>Request Sent!</h2>
            <p>Your perfume idea smells like a vibe already.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default CustomPerfumeRequest;
