import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddressPage.css";

function AddressPage() {
  const [address, setAddress] = useState({
    flat: "",
    building: "",
    street: "",
    village: "",
    landmark: "",
    pincode: "",
    city: "",
    state: "", // Added state field
  });

  const [showOverlay, setShowOverlay] = useState(false); // State to control overlay visibility
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddress({
      ...address,
      [name]: value,
    });
  };

  const handleAddAddress = () => {
    console.log("Address Details:", address);
    setShowOverlay(true); // Show the overlay with success message and checkmark

    setTimeout(() => {
      setShowOverlay(false); // Hide the overlay after 3 seconds
      navigate("/productpage"); // Redirect to Home page after overlay disappears
    }, 3000); // Wait for the animation to finish (3 seconds)
  };

  return (
    <div className="address-container">
      <h1>Add Delivery Address</h1>
      <form className="address-form">
        <div className="address-form-row">
          <div className="address-form-column">
            <label>
              Flat/House no.
              <input
                type="text"
                name="flat"
                value={address.flat}
                onChange={handleInputChange}
                placeholder="Enter flat or house number"
                required
              />
            </label>

            <label>
              Street/Colony
              <input
                type="text"
                name="street"
                value={address.street}
                onChange={handleInputChange}
                placeholder="Enter street name"
                required
              />
            </label>

            <label>
              Village
              <input
                type="text"
                name="village"
                value={address.village}
                onChange={handleInputChange}
                placeholder="Enter village name"
                required
              />
            </label>

            <label>
              Pincode
              <input
                type="text"
                name="pincode"
                value={address.pincode}
                onChange={handleInputChange}
                placeholder="Enter 6-digit pincode"
                maxLength="6"
                required
              />
            </label>
          </div>

          <div className="address-form-column">
            <label>
              Building
              <input
                type="text"
                name="building"
                value={address.building}
                onChange={handleInputChange}
                placeholder="Enter building name"
                required
              />
            </label>

            <label>
              Landmark
              <input
                type="text"
                name="landmark"
                value={address.landmark}
                onChange={handleInputChange}
                placeholder="E.g., near Apollo Hospital"
              />
            </label>

            <label>
              Town/City
              <input
                type="text"
                name="city"
                value={address.city}
                onChange={handleInputChange}
                placeholder="Enter town or city"
                required
              />
            </label>

            <label>
              State
              <input
                type="text"
                name="state"
                value={address.state}
                onChange={handleInputChange}
                placeholder="Enter state"
                required
              />
            </label>
          </div>
        </div>

        <button type="button" onClick={handleAddAddress}>
          Add Address
        </button>
      </form>

      {showOverlay && (
        <div className="overlay">
          <div className="checkmark-animation">✔</div>
          <p className="success-message">Order Placed Successfully</p>
        </div>
      )}
    </div>
  );
}

export default AddressPage;