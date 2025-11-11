const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const Product = require("../model/Product"); // Correct path to Product model

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Folder to store the uploaded files
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Unique file name based on timestamp
  }
});

const upload = multer({ storage: storage });

// Add product route (handling file upload)
router.route("/add").post(upload.single("productImage"), (req, res) => {
  const { name,email, item, category, quantity, price, district, mobile, address, expireDate, farmerId } = req.body;
  const productImage = req.file ? req.file.filename : null; // Save the image file name

  const newProduct = new Product({
    name,
    email,
    item,
    productImage, // Save the file name here
    category,
    quantity,
    price,
    district,
    mobile,
    address,
    expireDate,
    farmerId // Save the farmer's ID along with product details
  });

  newProduct
    .save()
    .then(() => {
      res.json({ message: "Product added successfully!" });
    })
    .catch((error) => {
      console.error("Error adding product:", error);
      res.status(500).json({ message: "Failed to add product." });
    });
});

// Fetch all products route
router.route("/").get((req, res) => {
  Product.find()
    .then((products) => {
      res.json(products);
    })
    .catch((error) => {
      console.log(error);
      res.status(500).json({ message: "Failed to fetch products." });
    });
});

// Get products by category
router.route("/:category").get(async (req, res) => {
  const category = req.params.category;
  try {
    const products = await Product.find({ category: category }); // Changed field to category assuming your model uses it
    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "Error fetching products" });
  }
});

// Get products by farmer (Corrected the route)
router.route("/farmer/:farmerId").get(async (req, res) => {
  const farmerId = req.params.farmerId; // Get farmerId from URL parameters
  try {
    const products = await Product.find({ farmerId: farmerId }); // Find products by farmerId
    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "Error fetching farmer's products" });
  }
});
router.route("/delete/:id").delete(async (req, res) => {
  try {
    const productID = req.params.id;
    await Product.findByIdAndDelete(productID);
    res.status(200).send({ status: "product deleted" });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ status: "Error with deleting data" });
  }
});


// Fetch products by email
router.route("/email/:email").get(async (req, res) => {
  const email = req.params.email;
  try {
    const products = await Product.find({ email }); // Query based on email
    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching products by email:", error);
    res.status(500).json({ message: "Error fetching products." });
  }
});


// Fetch products by category and email
router.route("/category/:category/email/:email").get(async (req, res) => {
  const { category, email } = req.params;
  try {
    const products = await Product.find({ category, email });
    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching products by category and email:", error);
    res.status(500).json({ message: "Error fetching products." });
  }
});

// Update product route (handling optional file upload)
router.route("/update/:id").put(upload.single("productImage"), async (req, res) => {
  const productId = req.params.id;
  const { name, email, item, category, quantity, price, district, mobile, address, expireDate, farmerId } = req.body;
  const productImage = req.file ? req.file.filename : null; // New image file if uploaded

  try {
    // Find the existing product by ID
    const existingProduct = await Product.findById(productId);

    if (!existingProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Update product fields
    existingProduct.name = name || existingProduct.name;
    existingProduct.email = email || existingProduct.email;
    existingProduct.item = item || existingProduct.item;
    existingProduct.category = category || existingProduct.category;
    existingProduct.quantity = quantity || existingProduct.quantity;
    existingProduct.price = price || existingProduct.price;
    existingProduct.district = district || existingProduct.district;
    existingProduct.mobile = mobile || existingProduct.mobile;
    existingProduct.address = address || existingProduct.address;
    existingProduct.expireDate = expireDate || existingProduct.expireDate;
    existingProduct.farmerId = farmerId || existingProduct.farmerId;

    // Only update the image if a new one is provided
    if (productImage) {
      existingProduct.productImage = productImage;
    }

    // Save the updated product
    await existingProduct.save();
    res.status(200).json({ message: "Product updated successfully!", product: existingProduct });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ message: "Failed to update product." });
  }
});



module.exports = router;

