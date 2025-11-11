import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./ProductDetails.css";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ConsumerNavBar from "../ConsumerNavBar/ConsumerNavbar";
function ProductDetails() {
  const { item } = useParams(); // Get the item from the URL params
  const [productDetails, setProductDetails] = useState([]);
  const [user, setUser] = useState(null); // Null until user data is fetched
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(""); // Error state
  const token = localStorage.getItem("token"); // Assume token is stored in localStorage

  // Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        if (!token) {
          throw new Error("User is not logged in.");
        }

        const res = await axios.post("http://localhost:8070/seller/userdata", { token });
        setUser(res.data.data);
      } catch (err) {
        console.error("Error fetching user data:", err);
        setError("Failed to fetch user data.");
      }
    };

    fetchUserData();
  }, [token]);

  // Fetch product details
  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await fetch("http://localhost:8070/product");
        const data = await response.json();

        const details = data.filter(
          (product) => product.item.toLowerCase() === item.toLowerCase()
        );

        setProductDetails(details);
      } catch (err) {
        console.error("Error fetching product details:", err);
        setError("Failed to fetch product details.");
      } finally {
        setLoading(false); // Stop loading after fetch
      }
    };

    fetchProductDetails();
  }, [item]);

  // Function to handle adding the item to the cart
  const handleAddToCart = async (product) => {
    if (!user) {
      alert("Please log in to add items to the cart.");
      return;
    }

    try {
      const response = await fetch("http://localhost:8070/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: product._id,
          name: product.item,
          price: product.price,
          quantity: 1, // Default quantity
          image: `http://localhost:8070/uploads/${product.productImage}`,
          farmerId: product.farmerId,
          fname: user.fname,
          email: user.email,
          category: product.category,
        }),
      });

      if (response.ok) {
        toast.success(`${product.item} has been added to your cart.`);
      } else {
        const errorData = await response.json();
        alert(`Failed to add the product to the cart: ${errorData.message || "Unknown error"}`);
      }
    } catch (err) {
      console.error("Error adding product to cart:", err);
      alert("Something went wrong while adding the product to the cart.");
    }
  };

  return (
    <div className="product-details-page">
      <ConsumerNavBar/>
      <ToastContainer/>
      <h1>{item} Details</h1>
      <div className="product-details-container">
        {productDetails.length === 0 ? (
          <p>No details found for this product.</p>
        ) : (
          productDetails.map((product, index) => (
            <div key={index} className="product-detail-item">
              <img
                src={`http://localhost:8070/uploads/${product.productImage}`}
                alt={product.item}
                className="product-detail-image"
              />
              <div className="product-detail-info">
                <p>
                  <strong>Product Name:</strong> {product.item}
                </p>
                <p>
                  <strong>Category:</strong> {product.category}
                </p>
                <p>
                  <strong>Quantity(in Kg):</strong> {product.quantity}
                </p>
                <p>
                  <strong>Price(in rupees):</strong> ₹{product.price}
                </p>
                <p>
                  <strong>Farmer:</strong> {product.name}
                </p>
                <p>
                  <strong>district:</strong> {product.district}
                </p>
                <p>
                  <strong>Mobile.no :</strong> {product.mobile}
                </p>
                <p>
                  <strong>Expiry Date:</strong>{" "}
                  {new Date(product.expireDate).toLocaleDateString()}
                </p>
                <button
                  className="add-to-cart-button"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ProductDetails;

