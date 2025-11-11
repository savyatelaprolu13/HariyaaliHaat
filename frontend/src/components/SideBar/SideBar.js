import React from 'react';
import { Link } from 'react-router-dom'; // Using react-router-dom for navigation

const Sidebar = () => {
  return (
    <div style={sidebarStyles.container}>
      {/* Profile Image at the top left corner */}
      <div style={sidebarStyles.profileImageContainer}>
        <img
          src="https://i.pinimg.com/236x/da/e4/76/dae4765f4ac67070caad28c5828eba52.jpg" // Replace with your image URL or path
          alt="Profile"
          style={sidebarStyles.profileImage}
        />
      </div>
      <h2 style={sidebarStyles.header}>Consumer Dashboard</h2>
      <ul style={sidebarStyles.list}>
        <li style={sidebarStyles.listItem}>
          <Link to="/ConsumerProfilePage" style={sidebarStyles.link}>Profile</Link>
        </li>
        <li style={sidebarStyles.listItem}>
          <Link to="/MyOrders" style={sidebarStyles.link}>My Orders</Link>
        </li>
        <li style={sidebarStyles.listItem}>
          <Link to="/" style={sidebarStyles.link}>Logout</Link>
        </li>
      </ul>
    </div>
  );
};

// Inline styles for the sidebar
const sidebarStyles = {
  container: {
    width: '250px',
    height: '100vh',
    backgroundImage: 'url("https://c0.wallpaperflare.com/preview/491/742/348/basil-delicious-food-from-above.jpg")', // Replace with your image path
    backgroundSize: 'cover',
    backgroundPosition:'left',
    backgroundRepeat: 'no-repeat',
    padding: '20px',
    position: 'fixed',
    top: 0,
    left: 0,
    boxShadow: '2px 0 5px rgba(0,0,0,0.1)',
    backdropFilter: 'blur(10px)', // Blurs the background for a translucent effect
    backgroundColor: 'rgba(255, 255, 255, 0.9)', // Semi-transparent overlay
  },
  profileImageContainer: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  profileImage: {
    width: '60px', // Small image size
    height: '60px',
    borderRadius: '50%',
    objectFit: 'cover',
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.2)', // Subtle shadow
  },
  header: {
    textAlign: 'center',
    marginBottom: '20px',
    fontSize: '18px',
    color: '#fff', // White text for contrast
    fontWeight: 'bold',
    textShadow: '1px 1px 2px rgba(0, 0, 0, 0.5)', // Add shadow for readability
  },
  list: {
    listStyleType: 'none',
    padding: 0,
  },
  listItem: {
    margin: '10px 0',
  },
  link: {
    textDecoration: 'none',
    color: '#fff', // White text for better contrast
    fontSize: '16px',
    fontWeight: 'bold',
    display: 'block',
    padding: '10px',
    borderRadius: '5px',
    transition: 'background-color 0.3s ease',
    background: 'rgba(0, 0, 0, 0.5)', // Translucent background for links
  },
};

export default Sidebar;