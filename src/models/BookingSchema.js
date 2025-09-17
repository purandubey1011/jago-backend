const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
    },
    date: {
      type: String,
      required: [true, "Booking date is required"],
      trim: true,
    },
    slot: {
      type: String,
      required: [true, "Time slot is required"],
      trim: true,
    },
    paymentId: {
      type: String,
      required: [true, "Payment ID is required"],
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
