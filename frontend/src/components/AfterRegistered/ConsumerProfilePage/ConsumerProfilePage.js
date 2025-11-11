import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Modal, Button } from "react-bootstrap"; // Import Modal and Button components from React Bootstrap
import "./ConsumerProfilePage.css";
import Sidebar from "../../SideBar/SideBar";

const ProfilePage = () => {
  const [user, setUser] = useState({
    userRole: "",
    fname: "",
    lname: "",
    email: "",
    district: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [token] = useState(localStorage.getItem("token"));
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false); // State to control modal visibility

  // Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await axios.post("http://localhost:8070/seller/userdata", { token });
        setUser(res.data.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch user data.");
      }
    };

    fetchUserData();
  }, [token]);

  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:8070/seller/update/${user._id}`, user);
      toast.success("Profile updated successfully!");
      setIsEditing(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update profile.");
    }
  };

  const handleDeleteAccount = async () => {
    try {
      await axios.delete(`http://localhost:8070/seller/delete/${user._id}`);
      toast.success("Account deleted successfully.");
      
      // Redirect to the consumer page after a delay
      setTimeout(() => {
        localStorage.removeItem("token"); // Clear token from localStorage
        window.location.href = "/consumer"; // Redirect to the consumer page
      }, 2000); // Delay of 2 seconds
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete account.");
    }
  };

  // Open confirmation modal
  const openModal = () => setShowModal(true);

  // Close confirmation modal
  const closeModal = () => setShowModal(false);

  // Confirm account deletion
  const confirmDelete = () => {
    closeModal();
    handleDeleteAccount();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  return (
    <div className="container1">
      <Sidebar />
      <h2>Profile Page</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <form>
        <div>
          <label className="form-label">First Name</label>
          <input
            type="text"
            name="fname"
            className="form-control"
            value={user.fname}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>
        <div>
          <label className="form-label">Last Name</label>
          <input
            type="text"
            name="lname"
            className="form-control"
            value={user.lname}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>
        <div>
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={user.email}
            readOnly
          />
        </div>
        <div>
          <label className="form-label">District</label>
          <input
            type="text"
            name="district"
            className="form-control"
            value={user.district}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>
        <div className="text-center">
          {!isEditing ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setIsEditing(true)}
            >
              Update Profile
            </button>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-success me-2"
                onClick={handleUpdate}
              >
                Save Changes
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>
            </>
          )}
          <button
            type="button"
            className="btn btn-danger ms-3"
            onClick={openModal} // Trigger modal on click
          >
            Delete Account
          </button>
        </div>
      </form>

      {/* Confirmation Modal */}
      <Modal show={showModal} onHide={closeModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete your account? This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeModal}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>

      <ToastContainer />
    </div>
  );
};

export default ProfilePage;