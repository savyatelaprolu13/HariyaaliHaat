import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./AddProductPage.css";
import Navbar from "../NavbarRegistered/NavbarRegistered"
function AddProductPage() {
  const [userData, setUserData] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    item: "",
    productImage: null,
    category: "",
    quantity: 1,
    price: "",
    district: "",
    mobile: "",
    address: "",
    postingDate: new Date().toISOString().split("T")[0], // Initialize postingDate with current date
  });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch("http://localhost:8070/farmer/userdata", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
          body: JSON.stringify({
            token: window.localStorage.getItem("token"),
          }),
        });

        const data = await response.json();
        if (data.data === "token expired") {
          alert("Session expired. Please log in again.");
          window.localStorage.clear();
          window.location.href = "/login";
        } else {
          setUserData(data.data);
          setFormData((prev) => ({
            ...prev,
            name: data.data.fname || "",
            email: data.data.email || "",
            district: data.data.district || "", // Fetch district from logged-in user data
          }));
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value.charAt(0).toUpperCase() + value.slice(1), // Capitalize the first letter
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, productImage: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email) {
      toast.error("Email is required.");
      return;
    }

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (key === "productImage" && formData[key]) {
        data.append(key, formData[key]);
      } else {
        data.append(key, formData[key]);
      }
    });

    // Set expireDate as postingDate in the backend
    data.append("expireDate", formData.postingDate);
    data.append("farmerId", userData.email);

    try {
      const response = await axios.post("http://localhost:8070/product/add", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success(response.data.message || "Product added successfully!");
      setFormData({
        name: userData.fname || "",
        email: userData.email || "",
        item: "",
        productImage: null,
        category: "",
        quantity: 1,
        price: "",
        district: userData.district || "", // Reset district
        mobile: "",
        address: "",
        postingDate: new Date().toISOString().split("T")[0], // Reset to current date
      });
    } catch (error) {
      console.error("Error adding product:", error.response || error.message);
      toast.error(error.response?.data?.message || "Failed to add product.");
    }
  };

  if (!userData) {
    return <div>Loading user data...</div>;
  }

  return (
   
    <div className="add-product-page">
      <Navbar/>
      <ToastContainer />
      <form className="add-product-form" onSubmit={handleSubmit}>
        <center ><h3>Add New Product</h3></center>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={userData.fname || ""}
            readOnly
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={userData.email || ""}
            onChange={handleInputChange}
            required
          />
        </label>
        <label>
          Item:
          <input
            type="text"
            name="item"
            value={formData.item}
            onChange={handleInputChange}
            required
          />
        </label>
        <label>
          Product Image:
          <input type="file" name="productImage" onChange={handleFileChange} required />
        </label>
        <label>
          Category:
          <select
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            required
          >
            <option value="" disabled>Select a category</option>
            <option value="Vegetable">Vegetable</option>
            <option value="Fruit">Fruit</option>
            <option value="Spices">Spices</option>
            <option value="Grains">Grains</option>
            <option value="Other">Other</option>
          </select>
        </label>
        <label>
          Quantity (in kgs):
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleInputChange}
            min="1"
            required
          />
        </label>
        <label>
          Price:(per/kg)
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleInputChange}
            required
          />
        </label>
        <label>
          District:
          <input
            type="text"
            name="district"
            value={userData.district || ""}
            readOnly
          />
        </label>
        <label>
          Mobile:
          <input
            type="text"
            name="mobile"
            value={formData.mobile}
            onChange={handleInputChange}
            required
          />
        </label>
        <label>
          Address:
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            required
          />
        </label>
        <label>
          Posting Date (Current Date):
          <input
            type="text"
            name="postingDate"
            value={formData.postingDate}
            readOnly
          />
        </label>
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

export default AddProductPage;
