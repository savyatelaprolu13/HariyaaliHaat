import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom'; 
import './MyOrders.css'; 
import Sidebar from "../SideBar/SideBar";

const MyOrders = ({ userEmail }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userData, setUserData] = useState(null); 
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login"); 
        return;
      }

      try {
        const response = await fetch("http://localhost:8070/seller/userdata", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token }),
        });

        const result = await response.json();

        if (result.status === "ok") {
          setUserData(result.data); 
        } else {
          console.error(result.error);
          navigate("/login"); 
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        navigate("/login"); 
      }
    };

    fetchUserData();
  }, [navigate]);

  useEffect(() => {
    const fetchCartDetails = async () => {
      if (!userData?.email) return;

      try {
        setLoading(true);
        const response = await fetch(`http://localhost:8070/cart/email/${userData.email}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const result = await response.json();

        if (response.ok) {
          setCartItems(result);
        } else {
          throw new Error(result.message || "Failed to fetch cart details");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCartDetails();
  }, [userData]);

  if (loading) {
    return <p className="message loading">Loading cart details...</p>;
  }

  if (error) {
    return <p className="message error">Error: {error}</p>;
  }

  if (cartItems.length === 0) {
    return <p className="empty-cart-message">No items in the cart.</p>;
  }

  return (
    <div className="my-orders-background">
      <Sidebar />
      <div className="my-orders-container">
        <h1 >Previous Orders</h1>
        <ul className="cart-items1-list">
          {cartItems.map((item) => (
            <li key={item._id} className="cart-item1">
              <p><strong>Name:</strong> {item.name}</p>
              <p><strong>Price:</strong> ₹{item.price}</p>
              <p><strong>Quantity:</strong> {item.quantity}</p>
              <p><strong>Category:</strong> {item.category}</p>
              {item.image && <img src={item.image} alt={item.name} />}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MyOrders;