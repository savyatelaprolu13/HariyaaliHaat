import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate for redirection
import "./OtherPage.css";
import FooterNew from "../../Footer/FooterNew";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faSquarePlus } from "@fortawesome/free-solid-svg-icons";

function OtherPage() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState(""); // State for search input
  const navigate = useNavigate(); // Initialize the navigate function

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:8070/product/Other");
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProducts();
  }, []);

  const handleAddProduct = () => {
    navigate("/login"); // Correctly use navigate to redirect
  };

  // Filter products based on the search query
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.item.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

      <div className="nothing-cateogory-pages-veg"></div>
      <div className="search-container-veg">
        <input
          type="text"
          placeholder="Search other items..."
          className="search-input-veg"
          value={searchQuery} // Bind searchQuery state to the input
          onChange={(e) => setSearchQuery(e.target.value)} // Update searchQuery on input change
        />
        <button className="search-button-veg">
          <FontAwesomeIcon icon={faSearch} />
        </button>
        <div>
          <button
            className="add-products-button"
            onClick={handleAddProduct} // Correctly calling the function
          >
            <FontAwesomeIcon icon={faSquarePlus} /> {"  "} Add Other Items
          </button>
        </div>
      </div>
      
      <div className="products-container-veg">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="products-item-veg" key={product._id}>
              <a href="/login" className="product-item-veg-link">
                <img
                  src={`http://localhost:8070/uploads/${product.productImage}`}
                  alt={product.name}
                  className="product-item-veg-image"
                />
                <div className="content">
                  <p><strong>Farmer Name:</strong> {product.name}</p>
                  <p><strong>Item:</strong> {product.item}</p>
                  <p><strong>Price:</strong> ₹{product.price}</p>
                  <p><strong>District:</strong> {product.district}</p>
                </div>
              </a>
            </div>
          ))
        ) : (
          <p>No vegetable products found.</p>
        )}
      </div>

      <div className="nothing-cateogory-pages-below-veg"></div>
      <FooterNew />
    </div>
  );
}

export default OtherPage;
