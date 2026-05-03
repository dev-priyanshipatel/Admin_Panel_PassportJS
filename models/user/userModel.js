const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    unique: true,
  },
  role: {
    type: String,
    default: "User",
  },
  avatar: {
    type: String,
  },
  firstname: {
    type: String,
  },
  lastname: {
    type: String,
  },
  phone: {
    type: Number,
  },
  country: {
    type: String,
  },
  city: {
    type: String,
  },
  postalcode: {
    type: Number,
  },
});

const User = mongoose.model('user', userSchema);
module.exports = User;