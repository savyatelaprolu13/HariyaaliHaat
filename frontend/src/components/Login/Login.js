import "./login.css";
import React, { useState } from "react";
import Navbar from "../Navbar/Navbar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userRole, setUserRole] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!email || !password || !userRole) {
      alert("Please fill in all fields.");
      return;
    }

    let url = "";

    switch (userRole) {
      case "Farmer":
        url = "http://localhost:8070/farmer/login";
        break;
      case "Seller":
        url = "http://localhost:8070/seller/login";
        break;
      case "Deliveryman":
        url = "http://localhost:8070/deliveryman/login";
        console.log(email, password, userRole);
        break;
      default:
        break;
    }

    fetch(url, {
      method: "POST",
      crossDomain: true,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({
        email,
        password,
        userRole,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data, "userRegister");
        if (data.status === "ok") {
          toast.success("Login successful", { autoClose: 800 }); // Adjusted duration to 8 seconds
          window.localStorage.setItem("token", data.data);
          if (userRole === "Farmer") {
            window.location.href = "/RegFarmer";
          } else if (userRole === "Seller") {
            window.location.href = "/ProductPage";
          } else if (userRole === "Deliveryman") {
            window.location.href = "/deliveryman";
          }
        } else {
          alert("Login failed. Please check your credentials.");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Login failed. Please try again later.");
      });
  }

  return (
    <div>
      <Navbar />
      <ToastContainer />
      <div className="login-container">
        <div className="login-inner-container">
          <form onSubmit={handleSubmit}>
            <h3>Sign In</h3>
            <div className="email">
              <label>Email address</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="password">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="role">
              <label>Role</label>
              <select
                className="form-control"
                onChange={(e) => setUserRole(e.target.value)}
              >
                <option value="">Select Role</option>
                <option value="Farmer">Farmer</option>
                <option value="Seller">Consumer</option>
              </select>
            </div>
            <p className="text-forgot-password">
              <a href="/forgot-password">Forgot Password?</a>
            </p>
            <div className="login-button-container">
              <button type="submit" className="login-button">
                Login
              </button>
            </div>
            <p className="text-register">
              Don't have an account? <a href="/register">Sign Up</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
