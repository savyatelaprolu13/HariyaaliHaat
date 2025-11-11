import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
//import { Link } from "react-router-dom";
import "./ConsumerPage.css";
import FooterNew from "../Footer/FooterNew";
import TypeWriter from "../AutoWritingText/TypeWriter";

function ConsumerPage() {
  const [groupedProducts, setGroupedProducts] = useState({});
  const navigate = useNavigate(); // Initialize navigate

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("http://localhost:8070/product");
      const data = await response.json();

      // Group products dynamically by category and ensure uniqueness
      const grouped = data.reduce((acc, product) => {
        const category = product.category;

        if (!acc[category]) {
          acc[category] = [];
        }

        // Check for duplicate product names in the category
        if (!acc[category].some((item) => item.item === product.item)) {
          acc[category].push(product);
        }

        return acc;
      }, {});

      setGroupedProducts(grouped);
    };

    fetchData();
  }, []);
  const handleProductClick = (item) => {
    navigate(); // Use product name in the URL
  };
  return (
    <div>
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
          src="https://th.bing.com/th/id/R.c97b4c29055d66cb9dda3d2c8184b526?rik=7IzhgYxSLFCgxA&riu=http%3a%2f%2fprod.static9.net.au%2f_%2fmedia%2fnetwork%2fimages%2f2018%2f12%2f19%2f16%2f48%2fbuying_vegetables.jpg&ehk=undqtTbEPyTflRPhJDPJcgF3eDscg3Qq8wKo9KLNEns%3d&risl=&pid=ImgRaw&r=0"
          alt=""
          className="crop-image"
        />
      </div>

      <div className="type-writer-container">
        <TypeWriter
          text="Welcome Consumer!"
          loop={false}
          className="writer"
          textStyle={{
            fontFamily:"Gill Sans",
            fontSize: "60px",
          }}
        />
      </div>

      {/* 
      <div className="topic">
        <p>Product Categories</p>
      </div>
      */}
      <div className="nothing2"></div>
      <div className="topic">
        <p>Available Items</p>
      </div>
      <div className="page-container">
        {Object.keys(groupedProducts).map((category) => (
          <div key={category} className="category-section">
        <div className="topic-category"><p>{category}</p> </div><br/> 
               <div className="product-container">
              {groupedProducts[category].map((product, index) => (
                <div
                  key={index}
                  className="product-item"
                  onClick={() => handleProductClick(product.item)} // Add click handler
                  style={{ cursor: "pointer" }} // Add pointer cursor for better UX
                >
                  <img
                    src={`http://localhost:8070/uploads/${product.productImage}`}
                    alt={product.item}
                    className="product-image"
                  />
                  <p className="product-name">{product.item}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <FooterNew />
    </div>
  );
}

export default ConsumerPage;