const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  fullname: {
    type: String,
    minlength: [3, "Full name must be at least 3 characters long !"],
    trim: true,
  },
  username: String,
  email: String,
  password: {
    type: String,
    minlength: [6, "Password must be at least 6 characters long !"],
  },
  age: Number,
  phonenumber: {
    type: String,
    minlength: [10, "Phone number must be at least 10 digits !"],
    trim: true,
  },
  cart: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "product",
    },
  ],
  orders: {
    type: Array,
    default: [],
  },
  picture: {
    type: String,
  },
});

module.exports = mongoose.model("user", userSchema);
