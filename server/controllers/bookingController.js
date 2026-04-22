const Booking = require("../models/Booking");
const Slot = require("../models/Slot");
const Location = require("../models/Location");
const generateBookingId = require("../utils/generateBookingId");

const hasOverlap = (existingStart, existingEnd, requestedStart, requestedEnd) => {
  return requestedStart < existingEnd && requestedEnd > existingStart;
};

const findAvailableSlot = async (location, bookingDate, startTime, endTime, preferredSlotId) => {
  const slots = await Slot.find({ location }).sort({ slotNumber: 1 });
  const slotsToCheck = preferredSlotId
    ? slots.filter((slot) => slot._id.toString() === preferredSlotId.toString())
    : slots;

  for (const slot of slotsToCheck) {
    if (slot.status === "occupied") {
      continue;
    }

    const conflictingBooking = await Booking.findOne({
      slot: slot._id,
      bookingDate,
      bookingStatus: "booked"
    });

    if (
      conflictingBooking &&
      hasOverlap(conflictingBooking.startTime, conflictingBooking.endTime, startTime, endTime)
    ) {
      continue;
    }

    return slot;
  }

  return null;
};

const createBooking = async (req, res, next) => {
  try {
    const { location, bookingDate, startTime, endTime, vehicleNumber, preferredSlotId } = req.body;

    if (!location || !bookingDate || !startTime || !endTime || !vehicleNumber) {
      return res.status(400).json({ message: "All booking fields are required" });
    }

    if (startTime >= endTime) {
      return res.status(400).json({ message: "End time must be later than start time" });
    }

    const locationDoc = await Location.findById(location);
    if (!locationDoc) {
      return res.status(404).json({ message: "Location not found" });
    }

    let availableSlot = await findAvailableSlot(
      location,
      bookingDate,
      startTime,
      endTime,
      preferredSlotId
    );

    if (!availableSlot) {
      return res.status(400).json({
        message: preferredSlotId
          ? "Selected slot is no longer available for this time range"
          : "No slots available for this date and time"
      });
    }

    let booking;

    for (let attempt = 0; attempt < 5; attempt += 1) {
      try {
        booking = await Booking.create({
          bookingId: generateBookingId(),
          user: req.user._id,
          location,
          slot: availableSlot._id,
          bookingDate,
          startTime,
          endTime,
          vehicleNumber
        });
        break;
      } catch (error) {
        if (error.code !== 11000) {
          throw error;
        }

        availableSlot = await findAvailableSlot(
          location,
          bookingDate,
          startTime,
          endTime,
          preferredSlotId
        );
        if (!availableSlot) {
          return res.status(400).json({
            message: preferredSlotId
              ? "Selected slot was just booked by another user. Please choose another slot."
              : "Slot was just booked by another user. Please try again."
          });
        }
      }
    }

    if (!booking) {
      return res.status(400).json({ message: "Unable to book a slot right now. Please try again." });
    }

    const slots = await Slot.find({ location });
    const sameDayBookings = await Booking.find({
      location,
      bookingDate,
      bookingStatus: "booked"
    });
    const busySlotIds = new Set(
      sameDayBookings
        .filter((bookingItem) =>
          hasOverlap(bookingItem.startTime, bookingItem.endTime, startTime, endTime)
        )
        .map((bookingItem) => bookingItem.slot.toString())
    );
    const currentAvailableCount = slots.filter(
      (slot) => slot.status !== "occupied" && !busySlotIds.has(slot._id.toString())
    ).length;
    locationDoc.availableSlots = currentAvailableCount;
    await locationDoc.save();

    const populatedBooking = await Booking.findById(booking._id)
      .populate("location")
      .populate("slot");

    res.status(201).json(populatedBooking);
  } catch (error) {
    next(error);
  }
};

const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("location")
      .populate("slot")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    next(error);
  }
};

const getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("location")
      .populate("slot")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    next(error);
  }
};

const cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const isOwner = booking.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Not allowed to cancel this booking" });
    }

    if (booking.bookingStatus === "cancelled") {
      return res.status(400).json({ message: "Booking already cancelled" });
    }

    booking.bookingStatus = "cancelled";
    await booking.save();

    const slot = await Slot.findById(booking.slot);
    const location = await Location.findById(booking.location);
    if (location && slot) {
      const activeBookings = await Booking.find({
        location: location._id,
        bookingDate: booking.bookingDate,
        bookingStatus: "booked"
      });

      const activeSlotIds = new Set(activeBookings.map((item) => item.slot.toString()));
      const totalSlots = await Slot.countDocuments({
        location: location._id,
        status: { $ne: "occupied" }
      });

      location.availableSlots = Math.max(0, totalSlots - activeSlotIds.size);
      await location.save();
    }

    res.json({ message: "Booking cancelled successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
  cancelBooking
};
