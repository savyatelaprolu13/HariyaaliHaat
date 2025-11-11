const express = require("express");
const router = express.Router();
const resetPasswordController = require("../controllers/resetPasswordController");

// Route to send OTP for password reset
router.post("/send-otp", resetPasswordController.sendOtpForReset);

// Route to verify OTP
router.post("/verify-otp", resetPasswordController.verifyOtp);

// Route to reset password
router.post("/reset-password", resetPasswordController.resetPassword);

module.exports = router;