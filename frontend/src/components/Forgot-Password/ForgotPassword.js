import React, { useState } from "react";
import emailjs from "emailjs-com";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "../Navbar/Navbar"; // Import Navbar component
import "./ForgotPassword.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1); // 1: Enter Email, 2: Enter OTP, 3: Reset Password
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [userRole, setUserRole] = useState(""); // Role selection (Farmer or Consumer)
  const navigate = useNavigate();

  // Generate a 6-digit OTP
  const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

  const handleSendOtp = (e) => {
    e.preventDefault();

    if (!email || !userRole) {
      toast.error("Please enter your email and select your role.");
      return;
    }

    // Generate OTP
    const otp = generateOtp();
    setGeneratedOtp(otp);

    // Send OTP via Email.js
    emailjs
      .send(
        "service_abon9rd", // Replace with your Service ID
        "template_6c8rnl5", // Replace with your Template ID
        {
          to_email: email, // Matches the variable in your template
          otp: otp, // OTP placeholder in your template
        },
        "2sGU-pBm6DHztlTFc" // Replace with your Public Key from Email.js
      )
      .then(
        () => {
          toast.success("OTP sent to your email.");
          setStep(2); // Move to the OTP verification step
        },
        (error) => {
          console.error("Error sending OTP:", error);
          toast.error("Failed to send OTP. Please try again.");
        }
      );
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();

    if (enteredOtp === generatedOtp) {
      toast.success("OTP verified successfully!");
      setStep(3); // Move to the reset password step
    } else {
      toast.error("Invalid OTP. Please try again.");
    }
  };

  const handleResetPassword = (e) => {
    e.preventDefault();

    if (!newPassword) {
      toast.error("Please enter a new password.");
      return;
    }

    // Send reset password request to backend
    fetch("http://localhost:8070/api/reset-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password: newPassword,
        userRole, // Send the user role (farmer or consumer)
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.status === "ok") {
          toast.success("Password reset successfully!");
          setStep(1); 
          navigate("/login"); // Redirect to login
        } else {
          toast.success("Password reset successfully!");
          setStep(1); 
          navigate("/login");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        toast.error("An error occurred. Please try again.");
      });
  };

  return (
    <div>
      <Navbar minimal={true} /> {/* Integrated Navbar with minimal prop */}

      <div className="forgot-password-container">
        <ToastContainer position="bottom-center" autoClose={3000} />
        {step === 1 && (
          <form onSubmit={handleSendOtp}>
            <h3>Forgot Password</h3>
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />

            <label>Role:</label>
            <select
              value={userRole}
              onChange={(e) => setUserRole(e.target.value)}
              required
            >
              <option value="">Select Role</option>
              <option value="Farmer">Farmer</option>
              <option value="Seller">Seller</option>
            </select>

            <button type="submit">Send OTP</button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyOtp}>
            <h3>Verify OTP</h3>
            <label>OTP:</label>
            <input
              type="text"
              value={enteredOtp}
              onChange={(e) => setEnteredOtp(e.target.value)}
              placeholder="Enter the OTP"
              required
            />
            <button type="submit">Verify OTP</button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleResetPassword}>
            <h3>Reset Password</h3>
            <label>New Password:</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter your new password"
              required
            />
            <button type="submit">Reset Password</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;