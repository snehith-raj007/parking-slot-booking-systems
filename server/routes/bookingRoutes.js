const express = require("express");
const {
  createBooking,
  getMyBookings,
  getAllBookings,
  cancelBooking
} = require("../controllers/bookingController");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

router.post("/", protect, createBooking);
router.get("/my", protect, getMyBookings);
router.get("/", protect, adminOnly, getAllBookings);
router.put("/:id/cancel", protect, cancelBooking);

module.exports = router;
