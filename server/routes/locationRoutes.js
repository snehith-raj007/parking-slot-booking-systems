const express = require("express");
const {
  getLocations,
  getLocationById,
  createLocation,
  updateLocation,
  deleteLocation,
  getOwnerLocations
} = require("../controllers/locationController");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");
const ownerOnly = require("../middleware/ownerMiddleware");

const router = express.Router();

router.get("/", getLocations);
router.get("/my", protect, ownerOnly, getOwnerLocations);
router.get("/:id", getLocationById);
router.post("/", protect, createLocation);
router.put("/:id", protect, adminOnly, updateLocation);
router.delete("/:id", protect, adminOnly, deleteLocation);

module.exports = router;
