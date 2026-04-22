function BookingTable({ bookings, showUser = false }) {
  if (!bookings.length) {
    return <p className="empty-state">No bookings found.</p>;
  }

  return (
    <div className="table-wrapper table-wrapper--glass">
      <table className="table">
        <thead>
          <tr>
            <th>Booking ID</th>
            {showUser && <th>User</th>}
            <th>Location</th>
            <th>Slot</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking._id}>
              <td>{booking.bookingId}</td>
              {showUser && <td>{booking.user?.name || "-"}</td>}
              <td>{booking.location?.name}</td>
              <td>{booking.slot?.slotNumber}</td>
              <td>{booking.bookingDate}</td>
              <td>
                {booking.startTime} - {booking.endTime}
              </td>
              <td>
                <span className={`status-badge status-badge--${booking.bookingStatus}`}>
                  {booking.bookingStatus}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookingTable;
