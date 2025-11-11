const bcrypt = require("bcryptjs");
const Farmer = require("../model/Farmer");
const Seller = require("../model/Seller");

exports.resetPassword = async (req, res) => {
  const { email, password, userRole, otp } = req.body;

  try {
    // Validate OTP (assuming it's stored in DB or cache)
    const validOtp = await verifyOtp(email, otp); // Custom OTP verification function
    if (!validOtp) {
      return res.status(400).json({ error: "Invalid or expired OTP." });
    }

    // Find user based on role
    let user;
    if (userRole === "Farmer") {
      user = await Farmer.findOne({ email });
    } else if (userRole === "Seller") {
      user = await Seller.findOne({ email });
    }

    if (!user) {
      return res.status(404).json({ error: `${userRole} not found with this email.` });
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;

    // Save the updated password
    await user.save();

    res.status(200).json({ message: "Password reset successfully." });
  } catch (error) {
    console.error("Error resetting password:", error.message, error.stack);
    res.status(500).json({ error: "Server error, please try again later." });
  }
};

// Example OTP verification function
async function verifyOtp(email, otp) {
  // Add your OTP verification logic here (e.g., check Redis or database)
  return true; // Replace with actual logic
}