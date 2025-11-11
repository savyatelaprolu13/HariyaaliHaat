const bcrypt = require("bcryptjs");
const Farmer = require("../model/Farmer");
const Consumer = require("../model/Seller");  // If you also have a Consumer model
const jwt = require("jsonwebtoken");
//const OTP = require("../utils/otp");  // Your OTP generation utility (could be a separate file)

// Function to handle sending OTP for password reset
const sendOtpForReset = async (req, res) => {
  const { email, userRole } = req.body;

  try {
    // Find the user based on the role (Farmer or Consumer)
    let user;
    if (userRole === "Farmer") {
      user = await Farmer.findOne({ email });
    } else if (userRole === "Seller") {
      user = await Consumer.findOne({ email });
    }

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Generate OTP
    const otp = OTP.generateOtp();

    // Save OTP temporarily (you could save in the DB or cache)
    user.otp = otp;
    await user.save();

    // Send OTP via email (using emailjs or other services)
    // Send email logic here (e.g., using emailjs, nodemailer)

    res.status(200).json({ message: "OTP sent successfully." });
  } catch (error) {
    console.error("Error sending OTP:", error);
    res.status(500).json({ message: "Error sending OTP." });
  }
};

// Function to handle verifying OTP
const verifyOtp = async (req, res) => {
  const { email, otp, userRole } = req.body;

  try {
    // Find the user by email and role
    let user;
    if (userRole === "Farmer") {
      user = await Farmer.findOne({ email });
    } else if (userRole === "Seller") {
      user = await Seller.findOne({ email });
    }

    if (!user || user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP." });
    }

    // OTP verified successfully
    res.status(200).json({ message: "OTP verified." });
  } catch (error) {
    console.error("Error verifying OTP:", error);
    res.status(500).json({ message: "Error verifying OTP." });
  }
};

// Function to reset the password
const resetPassword = async (req, res) => {
  const { email, password : newPassword, userRole } = req.body;

  try {
    // Find the user by email and role
    let user;
    if (userRole === "Farmer") {
      user = await Farmer.findOne({ email });
    } else if (userRole === "Seller") {
      user = await Seller.findOne({ email });
    }

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update the user's password
    user.password = hashedPassword;
    await user.save();

    res.status(200).json({ message: "Password reset successfully." });
  } catch (error) {
    console.error("Error resetting password:", error);
    res.status(500).json({ message: "Error resetting password." });
  }
};

module.exports = {
  sendOtpForReset,
  verifyOtp,
  resetPassword,
};