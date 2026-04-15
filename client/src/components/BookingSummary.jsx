function BookingSummary({ summary }) {
  const items = [
    { label: "User Name", value: summary.userName },
    { label: "Event Name", value: summary.eventName },
    { label: "Tickets Booked", value: summary.ticketsBooked },
    { label: "Total Amount", value: `Rs. ${summary.totalAmount}` }
  ];

  return (
    <section className="summary-panel">
      <div className="panel-header">
        <p className="section-tag">Booking Summary</p>
        <h2>Confirmation Details</h2>
      </div>

      <p className="summary-message">{summary.message}</p>

      <div className="summary-grid">
        {items.map((item) => (
          <article className="summary-card" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

export default BookingSummary;
