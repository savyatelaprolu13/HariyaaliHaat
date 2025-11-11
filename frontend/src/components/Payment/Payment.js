/***import React, { useState } from "react";
import { useLocation } from "react-router-dom"; // To retrieve state passed via navigation
import "./Payment.css"; // Your CSS for styling

function Payment() {
  const location = useLocation(); // Retrieve state passed via navigate
  const totalAmount = location.state?.total || 0; // Default to 0 if no state is passed
  const [selectedPayment, setSelectedPayment] = useState(null); // Track selected payment method
  const [isPaymentConfirmed, setIsPaymentConfirmed] = useState(false); // To enable the confirm button
  const [showConfirmation, setShowConfirmation] = useState(false); // Track order confirmation animation

  // Payment options array
  const paymentOptions = [
    { name: "Cash on Delivery", symbol: "🛒" },
    { name: "PhonePe", symbol: "📱", url: "https://www.phonepe.com/" },
    { name: "Paytm", symbol: "💸", url: "https://www.paytm.com/" },
    { name: "Google Pay", symbol: "🅶", url: "https://pay.google.com/about/" },
    { name: "Credit/Debit Card", symbol: "💳" },
  ];

  // Handle payment option selection or deselection on double-click
  const handlePaymentSelection = (paymentMethod) => {
    if (selectedPayment === paymentMethod) {
      // If the same option is clicked again (double-tap), deselect it
      setSelectedPayment(null);
      setIsPaymentConfirmed(false); // Disable the Confirm Payment button
    } else {
      // Otherwise, select the payment method
      setSelectedPayment(paymentMethod);
      setIsPaymentConfirmed(true); // Enable the Confirm Payment button
    }
  };

  // Handle Confirm Payment Button Click
  const handleConfirmPayment = () => {
    if (selectedPayment === "Cash on Delivery") {
      // Show order confirmation animation for COD
      setShowConfirmation(true);
      setTimeout(() => {
        setShowConfirmation(false); // Hide the animation after 3 seconds
      }, 3000);
    } else {
      // Redirect to the payment gateway for other payment methods
      const selectedOption = paymentOptions.find(
        (option) => option.name === selectedPayment
      );
      if (selectedOption && selectedOption.url) {
        window.open(selectedOption.url, "_blank"); // Open the respective website in a new tab
      }
    }
  };

  return (
    <div className="payment-container">
      <h1 className="payment-title">Choose a Payment Method</h1>

      {/* Total Amount Section *//*}
      <div className="payment-summary">
        <h2>Total Amount: ₹{totalAmount.toFixed(2)}</h2>
      </div>

      {/* Payment Options Section *//*}
      <div className="payment-options">
        {paymentOptions.map((option, index) => (
          <div
            key={index}
            className={`payment-option ${selectedPayment === option.name ? "selected" : ""}`}
            onClick={() => handlePaymentSelection(option.name)}
          >
            {/* Show the tick mark on selection *//*}
            {selectedPayment === option.name && <div className="tick-mark">✔</div>}
            <div className="payment-symbol">{option.symbol}</div>
            <div className="payment-name">{option.name}</div>
          </div>
        ))}
      </div>

      {/* Confirm Payment Button *//*}
      <button
        className={`confirm-payment-button ${isPaymentConfirmed ? "active" : "inactive"}`}
        disabled={!isPaymentConfirmed}
        onClick={handleConfirmPayment}
      >
        Confirm Payment
      </button>

      {/* Order Confirmation Animation *//*}
      {showConfirmation && (
        <div className="order-confirmation">
          <h2>🎉 Order Placed Successfully! 🎉</h2>
        </div>
      )}
    </div>
  );
}

export default Payment;*/

import React, { useState } from "react";
import { useLocation } from "react-router-dom"; // To retrieve state passed via navigation
import "./Payment.css"; // Your CSS for styling

function Payment() {
  const location = useLocation(); // Retrieve state passed via navigate
  const totalAmount = location.state?.total || 0; // Default to 0 if no state is passed
  const [selectedPayment, setSelectedPayment] = useState(null); // Track selected payment method
  const [isPaymentConfirmed, setIsPaymentConfirmed] = useState(false); // To enable the confirm button
  const [showAnimation, setShowAnimation] = useState(false); // Control order confirmation animation

  // Payment options array
  const paymentOptions = [
    { name: "Cash on Delivery", symbol: "🛒" },
    { name: "PhonePe", symbol: "📱", url: "https://www.phonepe.com/" },
    { name: "Paytm", symbol: "💸", url: "https://www.paytm.com/" },
    { name: "Google Pay", symbol: "🅶", url: "https://pay.google.com/" },
    { name: "Credit/Debit Card", symbol: "💳" },
  ];

  // Handle payment option selection or deselection on double-click
  const handlePaymentSelection = (paymentMethod) => {
    if (selectedPayment === paymentMethod) {
      setSelectedPayment(null);
      setIsPaymentConfirmed(false); // Disable the Confirm Payment button
    } else {
      setSelectedPayment(paymentMethod);
      setIsPaymentConfirmed(true); // Enable the Confirm Payment button
    }
  };

  // Handle Confirm Payment Button Click
  const handleConfirmPayment = () => {
    if (selectedPayment === "Cash on Delivery") {
      // Show animation for Cash on Delivery
      setShowAnimation(true);
      setTimeout(() => {
        setShowAnimation(false); // Hide the animation after 3 seconds
      }, 3000);
    } else {
      // Redirect to external payment gateway for other payment methods
      const selectedOption = paymentOptions.find(
        (option) => option.name === selectedPayment
      );
      if (selectedOption && selectedOption.url) {
        window.open(selectedOption.url, "_blank"); // Open the respective website in a new tab
      }
    }
  };

  return (
    <div className="payment-container">
      <h1 className="payment-title">Choose a Payment Method</h1>

      {/* Total Amount Section */}
      <div className="payment-summary">
        <h2>Total Amount: ₹{totalAmount.toFixed(2)}</h2>
      </div>

      {/* Payment Options Section */}
      <div className="payment-options">
        {paymentOptions.map((option, index) => (
          <div
            key={index}
            className={`payment-option ${selectedPayment === option.name ? "selected" : ""}`}
            onClick={() => handlePaymentSelection(option.name)}
          >
            {selectedPayment === option.name && <div className="tick-mark">✔</div>}
            <div className="payment-symbol">{option.symbol}</div>
            <div className="payment-name">{option.name}</div>
          </div>
        ))}
      </div>

      {/* Confirm Payment Button */}
      <button
        className={`confirm-payment-button ${isPaymentConfirmed ? "active" : "inactive"}`}
        disabled={!isPaymentConfirmed}
        onClick={handleConfirmPayment}
      >
        Confirm Payment
      </button>

      {/* Order Confirmation Animation */}
      {showAnimation && (
        <div className="order-confirmation-animation">
          <div className="animation-content">
            <div className="package-box"></div>
            <div className="checkmark">✔</div>
            <h2>Order Placed Successfully!</h2>
          </div>
        </div>
      )}
    </div>
  );
}

export default Payment;


