const express = require("express");
const {
  getDashboardStats,
  getOwnerApprovalRequests,
  reviewOwnerRequest
} = require("../controllers/adminController");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

router.get("/dashboard", protect, adminOnly, getDashboardStats);
router.get("/owner-requests", protect, adminOnly, getOwnerApprovalRequests);
router.put("/owner-requests/:id", protect, adminOnly, reviewOwnerRequest);

module.exports = router;
