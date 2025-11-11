import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./CartPage.css";

function CartPage() {
  const [cart, setCart] = useState([]);
  const [selectedAddon, setSelectedAddon] = useState(null);
  const [addons] = useState([
    {
      name: "Bike",
      capacity: 50,
      price: 100,
      image: "http://5.imimg.com/data5/SELLER/Default/2023/2/WH/ER/JK/93093082/honda-sp-125-bike.jpg",
    },
    {
      name: "Auto",
      capacity: 100,
      price: 200,
      image: "http://www.team-bhp.com/forum/attachments/commercial-vehicles/1228964d1397198673-maharashtra-issue-81-450-replacement-auto-rickshaw-permits-yellow-double-light-isometric.jpg",
    },
    {
      name: "Van",
      capacity: 300,
      price: 300,
      image: "https://ace.tatamotors.com/images/mini-truck/tata-ace-modes/tata-ace-zip-xl.png",
    },
    {
      name: "Truck",
      capacity: Infinity,
      price: 500,
      image: "https://images.news18.com/ibnlive/uploads/2020/12/1608756772_tata-ultra-t.7.jpg?impolicy=website&width=510&height=356",
    },
  ]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await axios.get("http://localhost:8070/cart");
      const updatedCart = response.data.map((item) => ({
        ...item,
        quantity: 1,
      }));
      setCart(updatedCart);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching cart items:", error);
    }
  };

  const calculateTotalWeight = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  const selectAddonBasedOnWeight = () => {
    const totalWeight = calculateTotalWeight();
    if (totalWeight >= 1 && totalWeight <= 50) {
      setSelectedAddon(addons[0]);
    } else if (totalWeight > 50 && totalWeight <= 100) {
      setSelectedAddon(addons[1]);
    } else if (totalWeight > 100 && totalWeight <= 300) {
      setSelectedAddon(addons[2]);
    } else if (totalWeight > 300) {
      setSelectedAddon(addons[3]);
    }
  };

  useEffect(() => {
    selectAddonBasedOnWeight();
  }, [cart]);

  const calculateTotal = () => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const delivery = selectedAddon ? selectedAddon.price : 0;
    const tax = (subtotal + delivery) * 0.18;
    return {
      subtotal,
      delivery,
      tax,
      total: subtotal + delivery + tax,
    };
  };

  const { subtotal, delivery, tax, total } = calculateTotal();

  const incrementQuantity = async (id) => {
    const updatedCart = cart.map((item) =>
      item._id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCart(updatedCart);

    try {
      const updatedItem = updatedCart.find((item) => item._id === id);
      await axios.put(`http://localhost:8070/cart/${id}`, {
        quantity: updatedItem.quantity,
      });
    } catch (error) {
      console.error("Error updating quantity in backend:", error);
    }
  };

  const decrementQuantity = async (id) => {
    const updatedCart = cart.map((item) =>
      item._id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setCart(updatedCart);

    try {
      const updatedItem = updatedCart.find((item) => item._id === id);
      await axios.put(`http://localhost:8070/cart/${id}`, {
        quantity: updatedItem.quantity,
      });
    } catch (error) {
      console.error("Error updating quantity in backend:", error);
    }
  };

  const handleContinueToPurchase = () => {
    navigate("/address"); // Redirect to the Address page
  };

  if (loading) {
    return <p>Loading cart...</p>;
  }

  return (
    <div className="cart-container">
      <h1 className="cart-title">Shopping Cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item._id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-image" />
              <div className="cart-item-details">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-quantity">Quantity: {item.quantity}kg</p>
                <p className="cart-item-price">₹{(item.price * item.quantity).toFixed(2)}</p>
                <div className="quantity-controls">
                  <button onClick={() => decrementQuantity(item._id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => incrementQuantity(item._id)}>+</button>
                </div>
              </div>
              <button
                className="remove-button"
                onClick={() => {
                  axios.delete(`http://localhost:8070/cart/${item._id}`);
                  setCart(cart.filter((i) => i._id !== item._id));
                }}
              >
                Remove
              </button>
            </div>
          ))}
          <a href="/" className="continue-shopping">
            Continue Shopping
          </a>
        </div>

        <div className="order-summary">
          <h2 className="summary-title">Order Summary</h2>
          <div className="summary-details">
            <div className="summary-row">
              <span>Subtotal (Products)</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Charges (Add-on)</span>
              <span>₹{delivery.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax & GST</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <hr />
            <div className="summary-total">
              <span>Total(Cash on Delivery)</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
          <button
            className="checkout-button"
            onClick={handleContinueToPurchase}
          >
            Continue to Purchase
          </button>
        </div>
      </div>

      <h2 className="addons-title">Delivery Vehicle</h2>
      <div className="addons">
        {addons.map((addon, index) => (
          <div
            key={index}
            className={`addon-item ${
              selectedAddon?.name === addon.name ? "selected-addon" : "dimmed-addon"
            }`}
          >
            {selectedAddon?.name === addon.name && <div className="addon-tick">✔</div>}
            <img src={addon.image} alt={addon.name} className="addon-image" />
            <h3 className="addon-name">{addon.name}</h3>
            <p className="addon-capacity">Capacity: {addon.capacity}kg</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CartPage;