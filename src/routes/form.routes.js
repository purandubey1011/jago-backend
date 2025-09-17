let express = require("express");
let router = express.Router();
const { homepage,contactFormData, getBookedSlots, createBooking} = require("../controllers/form.controllers.js");

// home route
router.route("/").get(homepage)

// contact form route
router.route("/contact-us").post(contactFormData)

router.route("/bookings").post(createBooking);   // POST -> create

router.route("/bookings").get(getBookedSlots); 

module.exports = router;