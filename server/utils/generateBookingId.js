const generateBookingId = () => {
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `BK-${Date.now()}-${randomPart}`;
};

module.exports = generateBookingId;
