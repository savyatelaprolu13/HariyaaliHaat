const mongoose = require('mongoose');

const farmerPostSchema = new mongoose.Schema({
  email: { type: String, required: true },
  profileImage: { type: String, required: true }, // Store the path of the profile image
});

module.exports = mongoose.model('FarmerProfilePhoto', farmerPostSchema);
