const cartSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  category: { type: String, required: true },
  district: { type: String },
  mobile: { type: String },
  expireDate: { type: Date },
  productImage: { type: String },
  farmerId:{type:String},
  fname: { type: String, required: true },
  email:{type:String},
  category:{type:String},
});

module.exports = mongoose.model("Cart", cartSchema);


