import React, { useState, useEffect } from "react";
import "./FarmerPage.css";
import FooterNew from "../Footer/FooterNew";
import Categories from "../Catoegories/Categories"; // Fixed typo here
import TypeWriter from "../AutoWritingText/TypeWriter";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart, faShoppingBag, faChevronRight } from "@fortawesome/free-solid-svg-icons";

function FarmerPage() {
  const [products, setProducts] = useState([]);

  // Fetch data from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:8070/product");
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      {/* Navbar integrated directly */}
      <nav className="navbar navbar-expand-lg navbar-light fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">
            <img
              src={process.env.PUBLIC_URL + "/Navbar/logohari.png"}
              alt=""
              className="navbar-icon"
            />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="home">
                <a className="nav-link active" aria-current="page" href="/">
                  Home
                </a>
              </li>
            </ul>
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="login" href="/login">
                  Login
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="nothing"></div>
      <div className="crop-container">
        <img
          src="https://organicbiz.ca/wp-content/uploads/2019/05/vegetables-farmers-870915532-alle12-iStock-GettyImages.jpg"
          alt=""
          className="crop-image"
        />
      </div>

      <div className="type-writer-container">
        <TypeWriter
          text="Welcome Farmers!"
          loop={false}
          className="writer"
          textStyle={{
            fontFamily: "Gill Sans",
            fontSize: "60px",
          }}
        />
      </div>

      <div className="categories-container">
        <div className="categories-div">
          <Categories />
        </div>
      </div>

      {/* Fresh Farm Products Section */}
      <div className="nothing2"></div>
      <div className="topic">
        <p>Fresh Farm Products</p>
      </div>

      <div className="orders-wrapper">
        <div className="orders-container">
          {products.slice(0, 8).map((product, index) => (
            <div key={index} className="order-item">
              <img
                src={`http://localhost:8070/uploads/${product.productImage}`} // Fixed string interpolation here
                alt={product.item}
                className="order-image"
              />
              <div className="content">
                <p>
                  <strong>Product Name:</strong> {product.item}
                </p>
                <p>
                  <strong>Quantity: </strong> {product.quantity || "N/A"}
                </p>
                <p>
                  <strong>Price: ₹</strong> {product.price.toFixed(2)}
                </p>
                <p>
                  <strong>Posted Date: </strong> {product.expireDate || "N/A"}
                </p>
              </div>
            </div>
          ))}
        </div>
        
      </div>

      <FooterNew />
    </div>
  );
}

export default FarmerPage;
