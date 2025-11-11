const express = require("express");
const Cart = require("../model/Cart");
const router = express.Router();

// Add product to cart
router.post("/", async (req, res) => {
  try {
    const newCartItem = new Cart(req.body);
    const savedItem = await newCartItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(500).json({ error: "Failed to add product to cart" });
  }
});

// Get cart items
router.get("/", async (req, res) => {
  try {
    const cartItems = await Cart.find();
    res.json(cartItems);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch cart items" });
  }
});

module.exports = router;


