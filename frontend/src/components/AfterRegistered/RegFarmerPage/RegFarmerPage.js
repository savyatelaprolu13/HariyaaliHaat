import React, { useState, useEffect } from "react";
import "./RegFarmerPage.css";
import NavbarRegistered from "../../NavbarRegistered/NavbarRegistered";
import FooterNew from "../../Footer/FooterNew";
import RegCategories from "../RegCatoegories/RegCategories";
import TypeWriter from "../../AutoWritingText/TypeWriter";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart, faShoppingBag, faChevronRight } from "@fortawesome/free-solid-svg-icons";

function RegFarmerPage() {
  const [products, setProducts] = useState([]); // Store products
  const [loading, setLoading] = useState(true); // Loading state
  const [userData, setUserData] = useState(null); // Store user data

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
            token: window.localStorage.getItem("token"), // Token stored in localStorage
          }),
        });

        const data = await response.json();
        if (data.data === "token expired") {
          alert("Session expired. Please log in again.");
          window.localStorage.clear();
          window.location.href = "/login";
        } else {
          setUserData(data.data); // Store fetched user data
          window.localStorage.setItem("farmerEmail", data.data.email); // Store email in localStorage
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setLoading(false); // Stop loading
      }
    };

    fetchUserData();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      if (!userData || !userData.email) return;

      try {
        const response = await fetch(`http://localhost:8070/product/email/${userData.email}`);
        if (response.ok) {
          const data = await response.json();
          setProducts(data); // Store products
        } else {
          console.error("Failed to fetch products:", response.status);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    if (userData) fetchProducts(); // Fetch products once userData is available
  }, [userData]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <NavbarRegistered />
      <div className="nothing"></div>

      {/* Image Section */}
      <div className="crop-container">
        <img
          src="https://organicbiz.ca/wp-content/uploads/2019/05/vegetables-farmers-870915532-alle12-iStock-GettyImages.jpg"
          alt="Farmers"
          className="crop-image"
        />
      </div>

      {/* Welcome Section */}
      <div className="type-writer-container">
        {userData && userData.fname ? (
          <TypeWriter
            text={`Hello ${userData.fname}, Welcome!`}
            loop={false}
            className="writer"
            textStyle={{
              fontFamily: "Gill Sans",
              fontSize: "60px",
            }}
          />
        ) : (
          <div>Loading farmer details...</div>
        )}
      </div>

      {/* Categories Section */}
      <div className="categories-container">
        <div className="categories-div">
          <RegCategories />
        </div>
      </div>

      {/* Products Section */}
      <div className="nothing2"></div>
      <div className="topic">
        <p>Your Products</p>
      </div>

      <div className="orders-wrapper">
        <div className="orders-container">
          {products.length > 0 ? (
            products.slice(0, 8).map((product, index) => (
              <div key={index} className="reg-order-item">
                <img
                  src={`http://localhost:8070/uploads/${product.productImage}`}
                  alt={product.item || "Product Image"}
                  className="order-image"
                />
                <p><strong>ProductName:</strong>{product.item}</p>
                <p><strong>Quantity:</strong>{product.quantity || "N/A"}</p>
                <p><strong>Price: ₹</strong>{product.price ? product.price.toFixed(2) : "N/A"}</p>
                <p>
                <strong>Posted Date:</strong>{" "}
                  {product.expireDate
                    ? new Date(product.expireDate).toLocaleDateString()
                    : "N/A"}
                </p>
                
                
              </div>
            ))
          ) : (
            <p>No products available</p>
          )}
        </div>
        {products.length > 8 && (
          <a href="/farmerorder" className="view-all-button1">
            <FontAwesomeIcon icon={faChevronRight} className="arrow-icon" />
          </a>
        )}
      </div>

      <FooterNew />
    </div>
  );
}

export default RegFarmerPage;
