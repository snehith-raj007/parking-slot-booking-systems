const mongoose = require("mongoose");
const dotenv = require("dotenv");

const connectDB = require("../config/db");
const User = require("../models/User");
const Location = require("../models/Location");
const Slot = require("../models/Slot");
const Booking = require("../models/Booking");
const bcrypt = require("bcryptjs");

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    await Promise.all([
      Booking.deleteMany(),
      Slot.deleteMany(),
      Location.deleteMany(),
      User.deleteMany()
    ]);

    const hashedPassword = await bcrypt.hash("12345678", 10);

    const [owner] = await User.insertMany([
      {
        name: "Sample Owner",
        email: "owner@parking.com",
        password: hashedPassword,
        role: "owner"
      }
    ]);

    const locations = await Location.insertMany([
      {
        name: "City Mall Parking",
        address: "Main Road, Vijayawada",
        city: "Vijayawada",
        owner: owner._id,
        type: "mall",
        totalSlots: 5,
        availableSlots: 5,
        approvalStatus: "approved"
      },
      {
        name: "Sunrise Hospital Parking",
        address: "MG Road, Guntur",
        city: "Guntur",
        owner: owner._id,
        type: "hospital",
        totalSlots: 4,
        availableSlots: 4,
        approvalStatus: "approved"
      },
      {
        name: "Tech Park Office Parking",
        address: "IT Street, Hyderabad",
        city: "Hyderabad",
        owner: owner._id,
        type: "office",
        totalSlots: 6,
        availableSlots: 6,
        approvalStatus: "approved"
      }
    ]);

    const slots = [];
    locations.forEach((location) => {
      for (let i = 1; i <= location.totalSlots; i += 1) {
        slots.push({
          location: location._id,
          slotNumber: `${location.name.slice(0, 2).toUpperCase()}-${i}`,
          status: "available"
        });
      }
    });

    await Slot.insertMany(slots);
    console.log("Seed data inserted successfully");
    process.exit(0);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
  }
};

seedData();
