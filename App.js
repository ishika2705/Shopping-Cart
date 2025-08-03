import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './Signup';
import Login from './Login';
import Dashboard from './Dashboard';
import Cart from './Cart'; 
import AddToCart from './AddToCart';
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/cart" element={<Cart />} /> {/* ✅ Cart Route */}
        <Route path="/add-to-cart" element={<AddToCart />} />
      </Routes>
    </Router>
  );
};

export default App;
