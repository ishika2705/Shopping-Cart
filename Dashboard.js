import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Dashboard.css';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [items, setItems] = useState([]);
  const [token, setToken] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) {
      navigate('/login');
      return;
    }
    setToken(storedToken);
    fetchItems(storedToken);
  }, [navigate]);

  const fetchItems = async (authToken) => {
    try {
      const res = await axios.get('http://localhost:8080/items', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      setItems(res.data);
    } catch (error) {
      console.error('Failed to fetch items');
    }
  };

  const handleAddToCart = async (itemId) => {
    try {
      await axios.post(
        'http://localhost:8080/cart/add',
        { item_id: itemId, quantity: 1 },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert('Item added to cart');
    } catch (error) {
      alert('Failed to add item to cart');
    }
  };

  const handleRemoveFromCart = async (itemId) => {
    try {
      await axios.delete('http://localhost:8080/cart/remove', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: { item_id: itemId }, // Send item_id in the body
      });
      alert('Item removed from cart');
    } catch (error) {
      alert('Failed to remove item from cart');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <h2>🛒 Welcome to the Dashboard</h2>
      <button className="logout" onClick={handleLogout}>Logout</button>
      <h3>Items List:</h3>
      <div className="items-container">
        {items.map((item) => (
          <div className="item-card" key={item.ID}>
            <h4>{item.name}</h4>
            <p>{item.description}</p>
            <p>₹{item.price}</p>
            <button onClick={() => handleAddToCart(item.ID)}>Add to Cart</button>
            <button onClick={() => handleRemoveFromCart(item.ID)} className="remove-btn">
              Remove from Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
