const User = require("../models/User");
const Location = require("../models/Location");
const Slot = require("../models/Slot");
const Booking = require("../models/Booking");

const getDashboardStats = async (req, res, next) => {
  try {
    const [users, locations, slots, bookings, availableSlots, pendingOwners] = await Promise.all([
      User.countDocuments(),
      Location.countDocuments(),
      Slot.countDocuments(),
      Booking.countDocuments(),
      Slot.countDocuments({ status: "available" }),
      Location.countDocuments({ approvalStatus: "pending" })
    ]);

    res.json({
      totalUsers: users,
      totalLocations: locations,
      totalSlots: slots,
      totalBookings: bookings,
      availableSlots,
      bookedOrOccupiedSlots: slots - availableSlots,
      pendingOwnerApprovals: pendingOwners,
      recentBookings: await Booking.find()
        .populate("user", "name email")
        .populate("location", "name city")
        .populate("slot", "slotNumber")
        .sort({ createdAt: -1 })
        .limit(5)
    });
  } catch (error) {
    next(error);
  }
};

const getOwnerApprovalRequests = async (req, res, next) => {
  try {
    const locations = await Location.find({ approvalStatus: "pending" })
      .populate("owner", "name email")
      .sort({ createdAt: -1 });

    res.json(locations);
  } catch (error) {
    next(error);
  }
};

const reviewOwnerRequest = async (req, res, next) => {
  try {
    const { approvalStatus, approvalNote } = req.body;

    if (!["approved", "rejected"].includes(approvalStatus)) {
      return res.status(400).json({ message: "Approval status must be approved or rejected" });
    }

    const location = await Location.findById(req.params.id);
    if (!location) {
      return res.status(404).json({ message: "Parking location not found" });
    }

    location.approvalStatus = approvalStatus;
    location.approvalNote = approvalNote || "";
    await location.save();

    res.json(location);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getOwnerApprovalRequests,
  reviewOwnerRequest
};
