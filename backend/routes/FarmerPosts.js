const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const FarmerPost = require('../model/FarmerPost');

// Set up multer for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads/posts/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// Add a post
router.post('/add', upload.single('postImage'), async (req, res) => {
  const { email } = req.body;
  const postImage = req.file.filename;

  try {
    const newPost = new FarmerPost({
      email,
      postImage
    });

    await newPost.save();
    res.status(200).json({ message: 'Post uploaded successfully!' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to upload post' });
  }
});

// Delete a post

// Delete a post
router.delete('/delete/:postId', (req, res) => {  // Corrected path
  const postId = req.params.postId;
  FarmerPost.findByIdAndDelete(postId)
    .then(() => res.status(200).send({ message: 'Post deleted successfully' }))
    .catch((err) => res.status(500).send({ message: 'Error deleting post', error: err }));
});


// Get all posts by email
router.get('/email/:email', async (req, res) => {
  try {
    const posts = await FarmerPost.find({ email: req.params.email });
    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch posts' });
  }
});

module.exports = router;
