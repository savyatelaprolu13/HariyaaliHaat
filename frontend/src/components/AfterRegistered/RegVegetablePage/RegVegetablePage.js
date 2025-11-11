import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate for redirection
import "./RegVegetablePage.css";
import Navbar from "../../NavbarRegistered/NavbarRegistered";
import FooterNew from "../../Footer/FooterNew";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faSquarePlus,
  faChevronUp,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";

function RegVegetablePage() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState(""); // State for search input
  const [loading, setLoading] = useState(true); // Handle loading state
  const [expandedItems, setExpandedItems] = useState({}); // Track expanded items
  const navigate = useNavigate(); // Initialize the navigate function

  // Get email from localStorage
  const email = localStorage.getItem("farmerEmail");
  const category = "Vegetable"; // Replace this with the category name you want to fetch

  // Fetch products by category and email
  useEffect(() => {
    if (email) {
      const fetchProducts = async () => {
        try {
          const response = await fetch(
            `http://localhost:8070/product/category/${category}/email/${email}`
          );
          if (response.ok) {
            const data = await response.json();
            setProducts(data); // Store fetched products
          } else {
            console.error("Failed to fetch products:", response.status);
          }
        } catch (error) {
          console.error("Error fetching products:", error);
        } finally {
          setLoading(false); // Stop loading after fetching
        }
      };

      fetchProducts();
    } else {
      console.error("Email is not available in localStorage.");
      setLoading(false); // Stop loading if no email found
    }
  }, [email, category]);

  const handleAddProduct = () => {
    navigate("/add-product"); // Redirection to AddProductPage
  };

  // Toggle "View More" for a product
  const toggleExpand = (id) => {
    setExpandedItems((prevState) => ({
      ...prevState,
      [id]: !prevState[id], // Toggle the expanded state
    }));
  };

  // Filter products based on the search query
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return <div>Loading...</div>; // Show a loading indicator while data is being fetched
  }

  return (
    <div>
      <Navbar />

      <div className="nothing-cateogory-pages-veg"></div>
      <div className="search-container-veg">
        <input
          type="text"
          placeholder="Search vegetables..."
          className="search-input-veg"
          value={searchQuery} // Bind searchQuery state to the input
          onChange={(e) => setSearchQuery(e.target.value)} // Update searchQuery on input change
        />
        <button className="search-button-veg">
          <FontAwesomeIcon icon={faSearch} />
        </button>
        <div>
          <button className="add-products-button" onClick={handleAddProduct}>
            <FontAwesomeIcon icon={faSquarePlus} /> {"  "} Add New Vegetable
          </button>
        </div>
      </div>

      <div className="products-container-veg">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              className={`products-item-veg ${
                expandedItems[product._id] ? "expanded" : ""
              }`}
              key={product._id}
            >
              <div className="product-item-veg-link">
                <img
                  src={`http://localhost:8070/uploads/${product.productImage}`}
                  alt={product.name}
                  className="product-item-veg-image"
                />
                <div className="content">
                  <p>
                    <strong>Farmer Name:</strong> {product.name}
                  </p>
                  <p>
                    <strong>Item:</strong> {product.item}
                  </p>
                  {expandedItems[product._id] && (
                    <>
                      <p>
                        <strong>Category:</strong> {product.category}
                      </p>
                      <p>
                        <strong>Quantity:</strong> {product.quantity}
                      </p>
                      <p>
                        <strong>Price:</strong> ₹{product.price}
                      </p>
                      <p>
                        <strong>District:</strong> {product.district}
                      </p>
                      <p>
                        <strong>Mobile:</strong> {product.mobile}
                      </p>
                      <p>
                        <strong>Address:</strong> {product.address}
                      </p>
                      <p>
                        <strong>PostedDate:</strong> {product.expireDate}
                      </p>
                    </>
                  )}
                  </div>
                  <p
                    className="view-more-text"
                    onClick={() => toggleExpand(product._id)}
                  >
                    {expandedItems[product._id] ? "View Less" : "View More"}
                  </p>
                  <FontAwesomeIcon
                    icon={
                      expandedItems[product._id] ? faChevronUp : faChevronDown
                    }
                    className="toggle-arrow"
                    onClick={() => toggleExpand(product._id)}
                  />
                
              </div>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>

      <div className="nothing-cateogory-pages-below-veg"></div>
      <FooterNew />
    </div>
  );
}

export default RegVegetablePage;
