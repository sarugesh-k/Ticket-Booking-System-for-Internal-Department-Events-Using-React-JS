import { useEffect, useState } from "react";
import EventDetails from "./components/EventDetails";
import BookingForm from "./components/BookingForm";
import BookingSummary from "./components/BookingSummary";

const API_URL = import.meta.env.VITE_API_URL || "/api";

function App() {
  const [event, setEvent] = useState(null);
  const [summary, setSummary] = useState(null);
  const [pageError, setPageError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        setPageError("");

        const response = await fetch(`${API_URL}/event`);

        if (!response.ok) {
          throw new Error("Unable to load event details.");
        }

        const data = await response.json();
        setEvent(data);
      } catch (error) {
        setPageError(error.message || "Something went wrong while loading the event.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, []);

  const handleBookingSuccess = ({ booking, event: updatedEvent, message }) => {
    setEvent(updatedEvent);
    setSummary({
      userName: booking.name,
      eventName: booking.eventName,
      ticketsBooked: booking.tickets,
      totalAmount: booking.totalAmount,
      message
    });
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Internal Department Event</p>
          <h1>Ticket Booking Portal</h1>
          <p className="hero-text">
            View the seminar details, check live ticket availability, and complete
            your booking through a React frontend connected to an Express backend.
          </p>
        </div>
      </header>

      {loading ? <p className="status-card">Loading event details...</p> : null}
      {pageError ? <p className="status-card error">{pageError}</p> : null}

      {!loading && !pageError && event ? (
        <main className="layout-grid">
          <EventDetails event={event} />
          <BookingForm event={event} onBookingSuccess={handleBookingSuccess} apiUrl={API_URL} />
        </main>
      ) : null}

      {summary ? <BookingSummary summary={summary} /> : null}
    </div>
  );
}

export default App;
