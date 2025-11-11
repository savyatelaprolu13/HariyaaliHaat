const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 8070;

// Middleware for CORS, JSON parsing
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// MongoDB Connection
const URL = process.env.MONGODB_URL || "mongodb://localhost:27017/Farm2Market"; // Default fallback URL
console.log("MongoDB URL:", URL);

mongoose.connect(URL)
  .then(() => {
    console.log("MongoDB connection success!");
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
  });


// Routes
const productRouter = require("./routes/products");
app.use("/product", productRouter); // http://localhost:8070/product

const farmerRouter = require("./routes/farmers");
app.use("/farmer", farmerRouter); // http://localhost:8070/farmer

const sellerRouter = require("./routes/sellers");
app.use("/seller", sellerRouter); // http://localhost:8070/seller

const sellerOrderRouter = require("./routes/sellerOrders");
app.use("/sellerorder", sellerOrderRouter); // http://localhost:8070/sellerorder

const farmerOrderRouter = require("./routes/farmerOrders");
app.use("/farmerorder", farmerOrderRouter); // http://localhost:8070/farmerorder

const deliveryPostRouter = require("./routes/deliveryposts");
app.use("/deliverypost", deliveryPostRouter); // http://localhost:8070/deliverypost

const deliverymanRouter = require("./routes/deliverymen");
app.use("/deliveryman", deliverymanRouter); // http://localhost:8070/deliveryman

const farmerPostRouter = require("./routes/FarmerPosts"); // New route for farmer posts
app.use("/farmerpost", farmerPostRouter); // http://localhost:8070/farmerpost (New)

// Serve uploaded files statically (for images and documents)
app.use("/uploads", express.static("uploads")); // Serving uploaded files from "uploads" directory
app.use("/profiles", express.static(path.join(__dirname, "profiles"))); // Serving profile images from "profiles" directory

const passwordRoutes = require("./routes/passwordRoutes");
app.use("/api", passwordRoutes);


// Cart Schema and Routes
const cartSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
  quantity: { type: Number, default: 1 }, // Quantity with default value 1
  farmerId:String,
  fname:String,
  email:String,
  category:String,
});

const Cart = mongoose.model("Cart", cartSchema);

// Get all cart items
app.get("/cart", async (req, res) => {
  try {
    const cartItems = await Cart.find();
    res.json(cartItems);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch cart items." });
  }
});

// Add an item to the cart
app.post("/cart", async (req, res) => {
  const { name, price, image, quantity,farmerId,fname,email ,category} = req.body;

  try {
    const newItem = new Cart({ name, price, image, quantity ,farmerId,fname,email,category});
    await newItem.save();
    res.status(201).json({ message: "Item added to cart successfully!", newItem });
  } catch (error) {
    res.status(500).json({ error: "Failed to add item to cart." });
  }
});

// Get cart items by email
app.get("/cart/email/:email", async (req, res) => {
  const email = req.params.email;
  console.log("Fetching orders for email:", email);
  try {
    const orders = await Cart.find({ email }); // Query based on email
    res.status(200).json(orders); // Send the orders as response
  } catch (error) {
    console.error("Error fetching orders by email:", error);
    res.status(500).json({ message: "Error fetching orders." }); // Return an error message if fetching fails
  }
});

// Get cart items by farmerId
app.get("/cart/farmer/:farmerId", async (req, res) => {
  const farmerId = req.params.farmerId;
  console.log("Fetching orders for farmerId:", farmerId);
  try {
    const orders = await Cart.find({ farmerId }); // Query based on farmerId
    res.status(200).json(orders); // Send the orders as response
  } catch (error) {
    console.error("Error fetching orders by farmerId:", error);
    res.status(500).json({ message: "Error fetching orders." }); // Return an error message if fetching fails
  }
});

// Delete an item from the cart
app.delete("/cart/:id", async (req, res) => {
  try {
    const deletedItem = await Cart.findByIdAndDelete(req.params.id);
    if (!deletedItem) return res.status(404).json({ error: "Item not found." });
    res.json({ message: "Item removed from cart.", deletedItem });
  } catch (error) {
    res.status(500).json({ error: "Failed to remove item from cart." });
  }
});

// Update the quantity of a cart item
app.put("/cart/:id", async (req, res) => {
  const { quantity } = req.body;

  try {
    const updatedItem = await Cart.findByIdAndUpdate(
      req.params.id,
      { quantity },
      { new: true }
    );
    if (!updatedItem) return res.status(404).json({ error: "Item not found." });
    res.json({ message: "Cart item updated successfully.", updatedItem });
  } catch (error) {
    res.status(500).json({ error: "Failed to update cart item." });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is up and running on port number: ${PORT}`);
});

