const mongoose = require("mongoose");


const productSchema = new mongoose.Schema({
  discountPercentage: Number,
  stock: Number,
  thumbnail: String,
  title: String,
  description: String,
  status: String,
  deleted: {
    type: Boolean,
    default: false
  },
  price: Number,
  deleteAt: Date,
  position: Number
  },
  
  {
    timestamps: true
  }
);
const Product = mongoose.model("Product", productSchema, "products");

module.exports = Product;

