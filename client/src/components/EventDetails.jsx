function EventDetails({ event }) {
  const detailItems = [
    { label: "Event Name ", value: event.eventName },
    { label: "Department ", value: event.departmentName },
    { label: "Date ", value: event.eventDate },
    { label: "Time ", value: event.eventTime },
    { label: "Venue ", value: event.venue },
    { label: "Ticket Price ", value: `Rs. ${event.ticketPrice}` },
    { label: "Available Tickets ", value: event.availableTickets }
  ];

  return (
    <section className="panel">
      <div className="panel-header">
        <p className="section-tag">Event Details Module</p>
        <h2>{event.eventName}</h2>
      </div>

      <p className="panel-copy">{event.description}</p>

      <div className="detail-grid">
        {detailItems.map((item) => (
          <article className="detail-card" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </article>
        ))}
      </div>

      <div className="stats-strip">
        <div className="stats-pill">
          <span>Total Booked</span>
          <strong>{event.totalBookedTickets}</strong>
        </div>
        <div className={`stats-pill ${event.availableTickets === 0 ? "sold-out" : ""}`}>
          <span>Status</span>
          <strong>{event.availableTickets === 0 ? "Sold Out" : "Booking Open"}</strong>
        </div>
      </div>
    </section>
  );
}

export default EventDetails;
