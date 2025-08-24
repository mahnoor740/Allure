// App.js
// import React, { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import AllurePage from './Pages/land';
// import Home from './Pages/home';
// import Login from './Pages/login';
// import Women from './Pages/Women';
// import Cart from './Pages/Cart';
// import './App.css';

// function App() {
//   const [cartItems, setCartItems] = useState([]);

//   // Load cart from localStorage on mount
//   useEffect(() => {
//     const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
//     setCartItems(savedCart);
//   }, []);

//   const addToCart = (product) => {
//     const updatedCart = [...cartItems, product];
//     setCartItems(updatedCart);
//     localStorage.setItem('cart', JSON.stringify(updatedCart));
//   };

//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<AllurePage />} />
//         <Route path="/home" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route
//           path="/women"
//           element={<Women addToCart={addToCart} cartCount={cartItems.length} />}
//         />
//         <Route path="/cart" element={<Cart />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
// App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AllurePage from './Pages/land';
import Home from './Pages/home';
import Login from './Pages/login';
import Women from './Pages/Women';
import Men from './Pages/men'; // Add the correct path to Men.js
import Admin from './Pages/Admin'; // Uncomment if you want to use the Admin page
import Cart from './Pages/Cart';
import CustomPerfumeRequest from './Pages/custom'; // ⬅️ Added this line
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(savedCart);
  }, []);

  const addToCart = (product) => {
    const updatedCart = [...cartItems, product];
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<AllurePage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/women"
          element={<Women addToCart={addToCart} cartCount={cartItems.length} />}
        />
        <Route path="/men" element={<Men addToCart={addToCart} cartCount={cartItems.length} />} />
        <Route path="/admin" element={<Admin />} /> {/* Uncomment if you want to use the Admin page */}

        <Route path="/cart" element={<Cart />} />
        <Route path="/custom" element={<CustomPerfumeRequest />} /> {/* ⬅️ Added this route */}
      </Routes>
    </Router>
  );
}

export default App;

