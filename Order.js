// src/Orders.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios
      .get('http://localhost:8080/orders/view', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setOrders(res.data))
      .catch((err) => alert('Failed to fetch orders'));
  }, []);

  return (
    <div>
      <h2>Order History</h2>
      {orders.length ? (
        orders.map((order, index) => (
          <div key={index}>
            <h4>Order #{order.ID}</h4>
            <ul>
              {order.Items.map((item) => (
                <li key={item.ID}>
                  {item.Item.name} - Qty: {item.Quantity}
                </li>
              ))}
            </ul>
          </div>
        ))
      ) : (
        <p>No orders found</p>
      )}
    </div>
  );
};

export default Orders;
