const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
    },

    img:{
      type:String,
      required:true
    },

    name: {
      type: String,
      required: true
    },

    brand: {
      type: String
    },

    price: {
      type: Number,
      required: true
    },

    stock: {
      type: Number,
      default: 0
    },

    specs: {
      type: Object
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
