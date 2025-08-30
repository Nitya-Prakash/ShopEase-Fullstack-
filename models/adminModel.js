const mongoose = require("mongoose");

const adminSchema = mongoose.Schema({
  fullname: {
    type: String,
    minlength: [3, "Full name must be ateast 3 characters long !"],
    trim: true,
  },
  username: String,
  email: String,
  password: {
    type: String,
    minlength: [6, "Password must be 6 characters long !"],
    trim: true,
  },
  age: Number,
  phonenumber: {
    type: Number,
    minlength: [10, "Phone number must be 10 digits !"],
    trim: true,
  },
  gstin: String,
  products: {
    type: Array,
    default: [],
  },
  picture: {
    type: String,
  },
});

module.exports = mongoose.model("admin", adminSchema);
