const Slot = require("../models/Slot");
const Location = require("../models/Location");
const Booking = require("../models/Booking");

const hasOverlap = (existingStart, existingEnd, requestedStart, requestedEnd) => {
  return requestedStart < existingEnd && requestedEnd > existingStart;
};

const getSlotsByLocation = async (req, res, next) => {
  try {
    const slots = await Slot.find({ location: req.params.locationId }).sort({ slotNumber: 1 });
    const { bookingDate, startTime, endTime } = req.query;

    if (!bookingDate || !startTime || !endTime) {
      return res.json(
        slots.map((slot) => ({
          ...slot.toObject(),
          isAvailableForSelectedTime: slot.status !== "occupied"
        }))
      );
    }

    const bookings = await Booking.find({
      location: req.params.locationId,
      bookingDate,
      bookingStatus: "booked"
    });

    const busySlotIds = new Set(
      bookings
        .filter((booking) => hasOverlap(booking.startTime, booking.endTime, startTime, endTime))
        .map((booking) => booking.slot.toString())
    );

    return res.json(
      slots.map((slot) => ({
        ...slot.toObject(),
        isAvailableForSelectedTime:
          slot.status !== "occupied" && !busySlotIds.has(slot._id.toString())
      }))
    );
  } catch (error) {
    next(error);
  }
};

const createSlot = async (req, res, next) => {
  try {
    const { location, slotNumber, status } = req.body;
    const existingLocation = await Location.findById(location);

    if (!existingLocation) {
      return res.status(404).json({ message: "Location not found" });
    }

    const slot = await Slot.create({ location, slotNumber, status });
    res.status(201).json(slot);
  } catch (error) {
    next(error);
  }
};

const updateSlot = async (req, res, next) => {
  try {
    const slot = await Slot.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }

    res.json(slot);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSlotsByLocation,
  createSlot,
  updateSlot
};
