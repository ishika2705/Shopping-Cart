import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddToCart = () => {
  const [itemId, setItemId] = useState('');
  const [quantity, setQuantity] = useState('');
  const navigate = useNavigate();

  const handleAddToCart = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        'http://localhost:8080/cart/add',
        {
          item_id: parseInt(itemId),
          quantity: parseInt(quantity),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert('Item added to cart');
      navigate('/dashboard'); // ✅ Redirect to dashboard
    } catch (error) {
      alert('Failed to add item to cart');
    }
  };

  return (
    <div className="form-container">
      <h2>Add Item to Cart 🛒</h2>
      <input
        type="number"
        placeholder="Item ID"
        value={itemId}
        onChange={(e) => setItemId(e.target.value)}
      />
      <input
        type="number"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <button onClick={handleAddToCart}>Add to Cart</button>

      {/* Manual Back Button */}
      <button onClick={() => navigate('/dashboard')} style={{ marginTop: '10px' }}>
        ⬅️ Back to Dashboard
      </button>
    </div>
  );
};

export default AddToCart;
