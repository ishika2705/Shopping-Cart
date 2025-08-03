import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Cart.css';

const Cart = () => {
  const [cart, setCart] = useState(null);

  const token = localStorage.getItem('token');

  const fetchCart = async () => {
    try {
      const res = await axios.get('http://localhost:8080/cart/view', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart(res.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const placeOrder = async () => {
    try {
      await axios.post(
        'http://localhost:8080/orders/place',
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert('Order placed successfully');
      fetchCart(); 
    } catch (error) {
      alert('Failed to place order');
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cart && cart.Items && cart.Items.length > 0 ? (
        <>
          <ul>
            {cart.Items.map((item) => (
              <li key={item.ID}>
                {item.Item.name} - ₹{item.Item.price} x {item.quantity}
              </li>
            ))}
          </ul>
          <button onClick={placeOrder}>Place Order</button>
        </>
      ) : (
        <p>Your cart is empty</p>
      )}
    </div>
  );
};

export default Cart;
