const Location = require("../models/Location");

const getLocations = async (req, res, next) => {
  try {
    const locations = await Location.find({ approvalStatus: "approved" }).sort({ createdAt: -1 });
    res.json(locations);
  } catch (error) {
    next(error);
  }
};

const getLocationById = async (req, res, next) => {
  try {
    const location = await Location.findById(req.params.id).populate("owner", "name email");

    if (!location) {
      return res.status(404).json({ message: "Location not found" });
    }

    if (location.approvalStatus !== "approved" && (!req.user || req.user.role === "user")) {
      return res.status(403).json({ message: "Location is awaiting approval" });
    }

    res.json(location);
  } catch (error) {
    next(error);
  }
};

const createLocation = async (req, res, next) => {
  try {
    const payload = {
      ...req.body,
      totalSlots: Number(req.body.totalSlots),
      availableSlots: Number(req.body.availableSlots)
    };

    if (payload.availableSlots > payload.totalSlots) {
      payload.availableSlots = payload.totalSlots;
    }

    const location = await Location.create({
      ...payload,
      owner: req.user._id,
      approvalStatus: req.user.role === "admin" ? "approved" : "pending"
    });
    res.status(201).json(location);
  } catch (error) {
    next(error);
  }
};

const updateLocation = async (req, res, next) => {
  try {
    const location = await Location.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!location) {
      return res.status(404).json({ message: "Location not found" });
    }

    res.json(location);
  } catch (error) {
    next(error);
  }
};

const deleteLocation = async (req, res, next) => {
  try {
    const location = await Location.findByIdAndDelete(req.params.id);

    if (!location) {
      return res.status(404).json({ message: "Location not found" });
    }

    res.json({ message: "Location deleted successfully" });
  } catch (error) {
    next(error);
  }
};

const getOwnerLocations = async (req, res, next) => {
  try {
    const locations = await Location.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json(locations);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getLocations,
  getLocationById,
  createLocation,
  updateLocation,
  deleteLocation,
  getOwnerLocations
};
