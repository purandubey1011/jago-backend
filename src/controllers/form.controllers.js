const { catchAsyncErrors } = require("../middlewares/catchAsyncErrors.js")
const formSchema = require("../models/formSchema.js");
const Booking = require("../models/BookingSchema.js");
const { transporter } = require("../utils/Email.js"); // adjust the path if needed
const Stripe = require("stripe");
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// home page tasting 
exports.homepage = catchAsyncErrors(async (req, res, next) => {
    res.status(200).json({
        success: true,
        message: "Welcome to falverra"
    })
})


exports.contactFormData = catchAsyncErrors(async (req, res, next) => {
  try {
    const { name, email, subject, phoneNumber, message } = req.body;

    // ✅ Validate required fields
    if (!name || !email || !subject || !phoneNumber || !message) {
      return res.status(400).json({
        error: "All fields (phone, email, subject, phoneNumber, message) are required.",
      });
    }

    // Prepare data
    const contactData = { name, email, subject, phoneNumber, message };
    console.log(contactData);

    // Save to DB
    const newForm = new formSchema(contactData);
    await newForm.save();

    // ✉️ Send confirmation email
   try {
     await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email, // recipient
      subject: "✅ Your Contact Form Was Submitted Successfully!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; border-radius: 8px; padding: 20px; background-color: #f9f9f9;">
          <div style="text-align: center; padding-bottom: 20px;">
            <h2 style="color: #4CAF50;">🎉 Contact Form Submitted!</h2>
          </div>
          <p style="font-size: 16px; color: #333;">Hi there,</p>
          <p style="font-size: 15px; color: #333; line-height: 1.6;">
            We’ve received your message sent on <strong>${new Date().toLocaleDateString()}</strong>.
          </p>
          <hr style="border: none; border-top: 1px solid #ccc; margin: 20px 0;" />
          <h4 style="color: #4CAF50;">Submission Details</h4>
          <ul style="font-size: 15px; line-height: 1.6; color: #444; padding-left: 20px;">
            <li><strong>Name:</strong> ${name}</li>
            <li><strong>Alternate Phone:</strong> ${phoneNumber}</li>
            <li><strong>Subject:</strong> ${subject}</li>
            <li><strong>Message:</strong> ${message}</li>
          </ul>
          <p style="font-size: 15px; margin-top: 20px;">
            Our team will get back to you as soon as possible.
          </p>
          <p style="font-size: 13px; color: #999;">
            If you didn’t submit this form, please ignore this email or contact support.
          </p>
          <div style="text-align: center; font-size: 12px; color: #bbb; margin-top: 30px;">
            &copy; ${new Date().getFullYear()} Your Company. All rights reserved.
          </div>
        </div>
      `,
    });
   } catch (error) {
     console.error("Error sending email:", error);
   }

    return res.status(200).json({
      message: "Form submitted successfully and email sent.",
      data: contactData,
    });
  } catch (err) {
    console.error("Contact form error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

// ➡️ Create new booking
exports.createBooking = catchAsyncErrors(async (req, res, next) => {
  try {
    const { name, email, date, slot, paymentId } = req.body;

    // 🛑 Validate required fields
    if (!name || !email || !date || !slot || !paymentId) {
      return res.status(400).json({
        error: "All fields (name, email, date, slot, paymentId) are required.",
      });
    }

    // 💾 Save booking in DB
    const newBooking = await Booking.create({ name, email, date, slot, paymentId });
    await newBooking.save();

     // ✉️ Send booking confirmation email
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "✅ Your Appointment is Confirmed",
        html: `
          <div style="font-family: Arial, sans-serif; max-width:600px; margin:auto; border:1px solid #e0e0e0; border-radius:8px; padding:20px; background-color:#f9f9f9;">
            <div style="text-align:center; padding-bottom:20px;">
              <h2 style="color:#4CAF50;">Appointment Confirmed</h2>
            </div>
            <p style="font-size:16px; color:#333;">Hello ${name},</p>
            <p style="font-size:15px; color:#333; line-height:1.6;">
              Thank you for your payment. Your appointment has been successfully confirmed. Our team will get in touch with you shortly to provide any further details.
            </p>
            <hr style="border:none; border-top:1px solid #ccc; margin:20px 0;" />
            <h4 style="color:#4CAF50;">Booking Details</h4>
            <ul style="font-size:15px; line-height:1.6; color:#444; padding-left:20px;">
              <li><strong>Name:</strong> ${name}</li>
              <li><strong>Email:</strong> ${email}</li>
              <li><strong>Date:</strong> ${date}</li>
              <li><strong>Slot:</strong> ${slot}</li>
              <li><strong>Payment ID:</strong> ${paymentId}</li>
            </ul>
            <p style="font-size:13px; color:#999; margin-top:20px;">
              If you did not make this booking, please ignore this email or contact support.
            </p>
            <div style="text-align:center; font-size:12px; color:#bbb; margin-top:30px;">
              &copy; ${new Date().getFullYear()} Your Company. All rights reserved.
            </div>
          </div>
        `,
      });
    } catch (mailErr) {
      console.error("Error sending booking confirmation email:", mailErr);
      // Email failure does not prevent booking from being saved
    }

    return res.status(201).json({
      message: "✅ Booking created successfully & confirmation email sent.",
      data: newBooking,
    });
  } catch (err) {
    console.error("Create booking error:", err);
    return res.status(500).json({ error: "Server error while creating booking." });
  }
});


// ➡️ Get booked slots by date
exports.getBookedSlots = catchAsyncErrors(async (req, res, next) => {
  try {
    const { date } = req.query;
    if (!date) {
      return res.status(400).json({ error: "Date query is required." });
    }

    const bookings = await Booking.find({ date });
    const bookedSlots = bookings.map((b) => b.slot);

    return res.status(200).json({
      message: "Fetched booked slots successfully",
      bookedSlots,
    });
  } catch (err) {
    console.error("Get slots error:", err);
    return res.status(500).json({ error: "Server error while fetching slots." });
  }
});

// ➡️ CREATE CHECKOUT SESSION
exports.createCheckoutSession = catchAsyncErrors(async (req, res, next) => {
  try {
    const { amount, programName } = req.body;

    if (!amount || !programName) {
      return res.status(400).json({
        error: "Program name and amount are required",
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",  // If you want INR → change to "inr"
            product_data: { name: programName },
            unit_amount: amount * 100, // Stripe wants amount in cents
          },
          quantity: 1,
        },
      ],
      success_url: "https://jagocoach.com/success", // ← your frontend route
      cancel_url: "https://jagocoach.com/cancel",   // ← your frontend route
    });

    return res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe session error:", err);
    return res.status(500).json({ error: "Could not create checkout session" });
  }
});