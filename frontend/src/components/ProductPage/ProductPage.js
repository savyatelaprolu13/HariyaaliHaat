import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import "./ProductPage.css";
import ConsumerNavbar from "../ConsumerNavBar/ConsumerNavbar";
import FooterNew from "../Footer/FooterNew";


function ProductPage() {
  const [groupedProducts, setGroupedProducts] = useState({});
  const [searchQuery, setSearchQuery] = useState(""); // State to hold the search query
  const [filteredProducts, setFilteredProducts] = useState({});
  const navigate = useNavigate(); // Initialize navigate
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login"); // Redirect to login if no token is found
        return;
      }

      try {
        const response = await fetch("http://localhost:8070/seller/userdata", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token }),
        });

        const result = await response.json();

        if (result.status === "ok") {
          setUserName(result.data.fname); // Set the first name
        } else {
          console.error(result.error);
          navigate("/login"); // Redirect to login if there's an error
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        navigate("/login"); // Redirect to login in case of error
      }
    };

    fetchUserData();
  }, [navigate]);

  // Fetch products from the backend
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
      setFilteredProducts(grouped); // Initially, show all products
    };

    fetchData();
  }, []);

  // Handle product click and navigate to product details page
  const handleProductClick = (item) => {
    navigate(`/ProductDetails/${item}`); // Use product name in the URL
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    // Filter products based on the search query
    const filtered = Object.keys(groupedProducts).reduce((acc, category) => {
      const products = groupedProducts[category].filter((product) =>
        product.item.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) // You can add more criteria like product description, etc.
      );

      if (products.length > 0) {
        acc[category] = products;
      }

      return acc;
    }, {});

    setFilteredProducts(filtered);
  };
  const capitalizeFirstLetter = (name) => {
    return name.charAt(0).toUpperCase() + name.slice(1);
  };
  return (
    <div>
      <ConsumerNavbar />
      <div className="salutation-container">
        <h2>Hello {capitalizeFirstLetter(userName) || "Guest"}, </h2>
      </div>
      <div className="nothing"></div>

      <div className="page-container">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for products..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>

        {Object.keys(filteredProducts).length === 0 ? (
          <p>No products found matching your search.</p>
        ) : (
          Object.keys(filteredProducts).map((category) => (
            <div key={category} className="category-section">
              <h2 className="category-heading">{category}</h2>
              <div className="product-container">
                {filteredProducts[category].map((product, index) => (
                  <div
                    key={index}
                    className="product-item"
                    onClick={() => handleProductClick(product.item)} // Add click handler
                    style={{ cursor: "pointer" }} // Add pointer cursor for better UX
                  >
                    <img
                     src={`http://localhost:8070/uploads/${product.productImage}`}  // Fixed string interpolation here
                     alt={product.item}
                      className="product-image"
                    />
                    <p className="product-name">{capitalizeFirstLetter(product.item)}</p>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="footer">
        <FooterNew />
      </div>
    </div>
  );
}

export default ProductPage;