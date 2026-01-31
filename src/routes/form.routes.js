let express = require("express");
let router = express.Router();
const { homepage,contactFormData, getBookedSlots, createBooking,createCheckoutSession} = require("../controllers/form.controllers.js");


// home route
router.route("/").get(homepage)

// contact form route
router.route("/contact-us").post(contactFormData)

router.route("/bookings").post(createBooking);   // POST -> create

router.route("/bookings").get(getBookedSlots); 

router.route("/create-checkout-session").post(createCheckoutSession);

module.exports = router;