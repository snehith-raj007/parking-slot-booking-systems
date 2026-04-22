const express = require("express");
const { getSlotsByLocation, createSlot, updateSlot } = require("../controllers/slotController");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

router.get("/:locationId", getSlotsByLocation);
router.post("/", protect, adminOnly, createSlot);
router.put("/:id", protect, adminOnly, updateSlot);

module.exports = router;
