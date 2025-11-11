import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './FarmerProfilePage.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const FarmerProfilePage = ({ token }) => {
  const [farmer, setFarmer] = useState({});
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [postImage, setPostImage] = useState(null);
  const [performance, setPerformance] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [activeSection, setActiveSection] = useState('account'); // Default section
  const [posts, setPosts] = useState([]); // To store posts
  const [orderFilter, setOrderFilter] = useState('All');
  const [productFilter, setProductFilter] = useState('All');
  const [totalEarned, setTotalEarned] = useState(null);
  const [isEditingProductId, setIsEditingProductId] = useState(null);
  const [editedProduct, setEditedProduct] = useState({});

  // Fetch farmer data
  useEffect(() => {
    const fetchFarmerData = async () => {
      try {
        const response = await fetch('http://localhost:8070/farmer/userdata', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
          body: JSON.stringify({
            token: window.localStorage.getItem("token"), // Token stored in localStorage
          }),
        });

        const data = await response.json();
        if (data.data === 'token expired') {
          alert('Session expired. Please log in again.');
          window.localStorage.clear();
          window.location.href = '/login';
        } else {
          setFarmer(data.data); // Store fetched user data
          window.localStorage.setItem('farmerEmail', data.data.email); // Store email in localStorage
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    fetchFarmerData();
  }, []);

  // Fetch products, orders, and posts data
  useEffect(() => {
    const fetchProductsOrdersPosts = async () => {
      if (farmer.email) {
        try {
          const productResponse = await axios.get(`http://localhost:8070/product/email/${farmer.email}`);
          setProducts(productResponse.data);

          const orderResponse = await axios.get(`http://localhost:8070/cart/farmer/${farmer.email}`);
          setOrders(orderResponse.data);
          setPerformance(orderResponse.data.length); // Performance based on number of orders

          // Fetch posts data
          const postResponse = await axios.get(`/farmerpost/email/${farmer.email}`);
          setPosts(postResponse.data); // Set fetched posts
        } catch (error) {
          console.error('Error fetching products, orders, or posts:', error);
        }
      }
    };

    if (farmer.email) {
      fetchProductsOrdersPosts();
    }
  }, [farmer.email]);

  // Post upload handler
  const handlePostUpload = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('postImage', postImage);
    formData.append('email', farmer.email);

    axios.post('http://localhost:8070/farmerpost/add', formData)
      .then(() => {
        toast.success('Post uploaded successfully!');
        // Fetch posts again to display the new post
        axios.get(`http://localhost:8070/farmerpost/email/${farmer.email}`).then((response) => {
          setPosts(response.data); // Update posts with the latest data
        });
      })
      .catch((err) => console.error(err));
  };

  // Delete post handler
  const handleDeletePost = (postId) => {
    axios.delete(`http://localhost:8070/farmerpost/delete/${postId}`)
      .then((response) => {
        console.log(response);  // Log response for more details
        toast.success('Post deleted successfully!');
        setPosts(posts.filter(post => post._id !== postId));
      })
      .catch((err) => {
        console.error(err.response ? err.response.data : err);  // Log error response
        alert('Failed to delete post.');
      });
  };

  // Delete account handler
  const handleDeleteAccount = async () => {
    try {
      const res = await axios.delete(`http://localhost:8070/farmer/delete/${farmer._id}`);
      console.log("Delete response:", res); // Log the response
      toast.success('Account deleted successfully!');
      // Redirect or update UI accordingly
    } catch (err) {
      alert('Failed to delete account.');
      console.error(err);
    }
  };

  // Update profile handler
  const handleUpdateProfile = async () => {
    try {
      const res = await axios.put(`http://localhost:8070/farmer/update/${farmer._id}`, farmer);
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    } catch (err) {
      alert('Failed to update profile.');
      console.error(err);
    }
  };

  // Logout handler
  const handleLogout = () => {
    window.localStorage.removeItem('token');
    window.location.href = '/login'; // Redirect to login page
  };

  // Handle edit button click
  const handleEditProduct = (product) => {
    setIsEditingProductId(product._id);
    setEditedProduct({ ...product });
  };

  // Handle input change for product editing
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditedProduct({ ...editedProduct, [name]: value });
  };

  // Handle product update
  const handleUpdateProduct = async () => {
    try {
      await axios.put(`http://localhost:8070/product/update/${editedProduct._id}`, editedProduct);
      toast.success('Product updated successfully!');
      setProducts(products.map(product => (product._id === editedProduct._id ? editedProduct : product)));
      setIsEditingProductId(null);
    } catch (error) {
      console.error('Error updating product:', error);
      toast.error('Failed to update product.');
    }
  };
  const handleDeleteProduct = async (productId) => {
    try {
      await axios.delete(`http://localhost:8070/product/delete/${productId}`);
      toast.success('Product deleted successfully!');
      // Update the products state by filtering out the deleted product
      setProducts(products.filter(product => product._id !== productId));
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('Failed to delete product.');
    }
  };
  
  return (
    <div className="farmer-profile-page">
      <ToastContainer/>
      <aside className="sidebar">
      <div className="profile-photo">
     <img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxEQDw8QEBAQDg8PDw0PDQ0QDQ8NDw0PFhEWFhURExMYHSggGBolGxMTITEhJSk3Li4uFx8zODMsNygtLisBCgoKDQ0NDg0NDysZFRkrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrK//AABEIAOEA4QMBIgACEQEDEQH/xAAbAAEAAgMBAQAAAAAAAAAAAAAAAwQBAgUGB//EADAQAQACAAMFBgYCAwEAAAAAAAABAgMEESExQVFxBRJhgZHBIjJSobHRovATQuFy/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAH/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwD7iAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANZxI5tf8ANHP7SCQR/wCaP7EsxiRzBuMRLIAAAAAAAAAAAAAAAAAAAMWtpvBlpfEiP0hvizO7ZCMEtsaeiOZYEAAAAGYlvXFmPFGAs1xYnwSKTemJMeMclFoa0tE7mwAAAAAAAAAAAAAMWnTaDF7aK1rTO8vbWWqAAAAAAAEAAAAAM1nTcs4d9evFVZrOm0Fwa0trDZQAAAAAAAAAAVsa+s6cITYttIVQAEAABpjY0UjWfKOMmNiRWszPDhznk5OJiTadZ3/gE2LnLTu+GPDf6oJnXft67WBUIlPhZu9ePejlO37oAHWwMxF92yeMJXFraYnWNkxul1ctjd+uvGNkx4oqUAAAG+HfSfDitKSxgW2acvwolAAAAAAAAAkFfHtt6ImZlhAAAABz+0cTW0V4RtnrKolzU/Hb/wBTHoiVAAAABYyOJpeI4W2T7K7NZ0mJ5TEg7QywigADfCtpMejQBdGKTrEMqAAAAAADXEnZLZHj/LPl+QVgEAAAAHJzddL266+u1Evdo4e63lPsoqgAAAA2w662iOcxH3arXZ+FrbvcK/kHSYBFAAAAWcCdiRFl909fZKoAAAAAAI8f5Z8vykaYsbJBVAQAAAAYtWJiYnbE73LzGBNJ5xwl1WLViY0mNYngDii9i5D6Z08J/aC2UvH+uvSYlUQCaMrf6fvEJ8LIfVPlH7BVwcKbzpHnPCHWwsOKxERw+/izSkVjSI0hlFAAAAAAWMvunr7JUeBGxIoAAAAAAMTDICnLCTGrpPXajQAAAQ5jMxTZvnlHuCYmXLxM1e3HSOUbEEyo7XejnHqd6OcerigO13o5x6nejnHq4oDtxI4iXDzN67p18J2wDrCvl83Ftk/DP2nosIAAANsOuswCzSNIhsCgAAAAAAACPGrrHRWXVXFppPhO4GgMXtpEzO6I1QQZzMd2NI+aftHNzJbXvNpmZ3y1VAAAAAAAABfyWZ1+G2//AFnn4KBE6bt/AHbGmBid6sT69W6KLGBXjzQ0rrOi3EKAAAAAAAAAADW9dY0bAKdo02KvaFtKac5iPf2dPEpr14S5XakaRWPGQc8AQAAAAAAAAABf7NtstHKYn++i7EOf2Z81unu7GFh6dfwKzh00jx4twAAAAAAAAAAAAAQ5nL1xI0t5TxhMA8/msnbD37a8LRu8+Su9RMKGY7MrbbX4J5b6+nAHGFjGyWJTfXWOdfihXEAAAAATYOUvfdWdOc7IBCmy+WtiT8MbONp3Q6OX7LiNt570/TGyv/XQrWIjSI0iN0RsgVBlMpXDjZttO+3P9LAAAAAAAAAAAAAAAAAAAAI8TArb5qxPjMRr6pAFO/ZmHPCY6Wn3Rz2TT6rfx/ToAOdHZNPqt/H9JK9mYcfVPW36XQEWHlqV3ViPHTWfVKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/9k=" alt="Profile" className="profile-img" />
          </div>
        <h3>{farmer.fname} {farmer.lname}</h3>
        <ul>
          <li onClick={() => setActiveSection('account')}>Account Details</li>
          <li onClick={() => setActiveSection('posts')}>Posts</li>
          <li onClick={() => setActiveSection('performance')}>Performance & Orders</li>
          <li onClick={() => setActiveSection('products')}>Products</li>
          <li onClick={handleLogout}>Logout</li>
          <li onClick={handleDeleteAccount}>Delete Account</li>
        </ul>
      </aside>
      <div className="main-content">
        {activeSection === 'account' && (
          <section className="account-details">
            <h2>Account Details</h2>
            {isEditing ? (
              <>
                <label>First Name</label>
                <input
                  type="text"
                  value={farmer.fname}
                  onChange={(e) => setFarmer({ ...farmer, fname: e.target.value })}
                />
                <label>Last Name</label>
                <input
                  type="text"
                  value={farmer.lname}
                  onChange={(e) => setFarmer({ ...farmer, lname: e.target.value })}
                />
                <label>Email</label>
                <input type="email" value={farmer.email} disabled />
                <label>District</label>
                <input
                  type="text"
                  value={farmer.district}
                  onChange={(e) => setFarmer({ ...farmer, district: e.target.value })}
                />
                <button  className="buttonprofile=" onClick={handleUpdateProfile}>Save Changes</button>
                <button  className="buttonprofile" onClick={() => setIsEditing(false)}>Cancel</button>
              </>
            ) : (
              <>
                <p>First Name: {farmer.fname}</p>
                <p>Last Name: {farmer.lname}</p>
                <p>Email: {farmer.email}</p>
                <p>District: {farmer.district}</p>
                <button  className="buttonprofile" onClick={() => setIsEditing(true)}>Edit Profile</button>
              </>
            )}
          </section>
        )}
        {activeSection === 'posts' && (
          <section className="posts">
            <h2>Posts</h2>
            <form onSubmit={handlePostUpload}>
              <input type="file" onChange={(e) => setPostImage(e.target.files[0])} />
              <button  className="buttonprofile" type="submit">Upload Post</button>
            </form>
            <div className="posts-gallery">
              {posts.map((post) => (
                <div key={post._id} className="post">
                  <img
                    src={`http://localhost:8070/uploads/posts/${post.postImage}`}
                    alt="Post"
                    className="post-image"
                  />
                  <button  className="buttonprofile" onClick={() => handleDeletePost(post._id)}>Delete Post</button>
                </div>
              ))}
            </div>
          </section>
        )}
      {activeSection === 'performance' && (
  <section className="performance-orders">
    <h2>Performance</h2>
    <div className="performance-circle">
      <p>{performance} Orders</p>
    </div>

    <h2>Orders</h2>
    <div className="filters">
      <label><strong>Category:</strong> </label>
      <select onChange={(e) => setOrderFilter(e.target.value)}>
      <option value="All">All</option>
        <option value="Vegetable">Vegetable</option>
        <option value="Fruit">Fruit</option>
        <option value="Spices">Spices</option>
        <option value="Grains">Grains</option>
        <option value="Other">Other</option>
      </select>
      <button  className="buttonprofile" onClick={() => {
        const total = orders.reduce((sum, order) => {
          return sum + (order.price * order.quantity);
        }, 0);
        setTotalEarned(total);
      }}>
        Show Amount Earned
      </button>
    </div>

    {totalEarned !== null && (
      <p className="total-earned">Total Earned: ₹{totalEarned}</p>
    )}

    <table>
      <thead>
        <tr>
          <th>Consumer</th>
          <th>Category</th>
          <th>Item</th>
          <th>Price</th>
          <th>Quantity</th>
        </tr>
      </thead>
      <tbody>
        {orders
          .filter((order) => orderFilter === 'All' || order.category === orderFilter)
          .map((order) => (
            <tr key={order._id}>
              <td>{order.fname}</td>
              <td>{order.category}</td>
              <td>{order.name}</td>
              <td>{order.price}</td>
              <td>{order.quantity}</td>
            </tr>
        ))}
      </tbody>
    </table>
  </section>
)}

{activeSection === 'products' && (
 <section className="products1">
 <h2>Products</h2>
 <table>
   <thead>
     <tr>
       <th>Item</th>
       <th>Category</th>
       <th>Price</th>
       <th>Quantity</th>
       <th>Actions</th>
     </tr>
   </thead>
   <tbody>
  {products.map((product) => (
    <tr key={product._id}>
      {isEditingProductId === product._id ? (
        <>
          <td>
            <input
              type="text"
              name="item"
              value={editedProduct.item}
              onChange={handleEditChange}
            />
          </td>
          <td>
            <input
              type="text"
              name="category"
              value={editedProduct.category}
              onChange={handleEditChange}
            />
          </td>
          <td>
            <input
              type="number"
              name="price"
              value={editedProduct.price}
              onChange={handleEditChange}
            />
          </td>
          <td>
            <input
              type="number"
              name="quantity"
              value={editedProduct.quantity}
              onChange={handleEditChange}
            />
          </td>
          <td>
            <center>
              <div className="button-group">
            <button   onClick={handleUpdateProduct}>Save</button>
            <button onClick={() => setIsEditingProductId(null)}>Cancel</button>
            </div>
            </center>
            
          </td>
        </>
      ) : (
        <>
          <td>{product.item}</td>
          <td>{product.category}</td>
          <td>{product.price}</td>
          <td>{product.quantity}</td>
          <td>
            <center>
              <div className="button-group">
            <button  onClick={() => handleEditProduct(product)}>Edit</button>
            <button   onClick={() => handleDeleteProduct(product._id)}>Delete</button>
            </div>
            </center>
          </td>
        </>
      )}
    </tr>
  ))}
</tbody>

 
 </table>
</section>
)}

      </div>
    </div>
  );
};

export default FarmerProfilePage; 