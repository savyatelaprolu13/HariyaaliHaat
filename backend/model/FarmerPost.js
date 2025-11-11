// models/FarmerPost.js
const mongoose = require('mongoose');

const farmerPostSchema = new mongoose.Schema({
  email: { type: String, required: true },
  postImage: { type: String, required: true },
});

module.exports = mongoose.model('FarmerPost', farmerPostSchema);
