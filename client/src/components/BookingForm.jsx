import { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  department: "",
  tickets: ""
};

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

function BookingForm({ event, onBookingSuccess, apiUrl }) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [apiMessage, setApiMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSoldOut = event.availableTickets === 0;

  const validate = () => {
    const nextErrors = {};
    const ticketCount = Number(formData.tickets);

    if (!formData.name.trim()) {
      nextErrors.name = "Name is required.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Email ID is required.";
    } else if (!isValidEmail(formData.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!formData.department.trim()) {
      nextErrors.department = "Department is required.";
    }

    if (!formData.tickets) {
      nextErrors.tickets = "Number of tickets is required.";
    } else if (!Number.isInteger(ticketCount) || ticketCount <= 0) {
      nextErrors.tickets = "Enter a positive whole number.";
    } else if (ticketCount > event.availableTickets) {
      nextErrors.tickets = `Only ${event.availableTickets} ticket(s) are available.`;
    }

    if (isSoldOut) {
      nextErrors.tickets = "Tickets are sold out for this event.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (eventTarget) => {
    const { name, value } = eventTarget.target;
    setFormData((current) => ({
      ...current,
      [name]: value
    }));

    setErrors((current) => ({
      ...current,
      [name]: ""
    }));
    setApiMessage("");
  };

  const handleSubmit = async (submitEvent) => {
    submitEvent.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      setIsSubmitting(true);
      setApiMessage("");

      const response = await fetch(`${apiUrl}/book`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          tickets: Number(formData.tickets)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setApiMessage(data.message || "Unable to complete booking.");
        return;
      }

      onBookingSuccess(data);
      setApiMessage(data.message);
      setFormData(initialForm);
      setErrors({});
    } catch (_error) {
      setApiMessage("Server error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(initialForm);
    setErrors({});
    setApiMessage("");
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <p className="section-tag">Ticket Booking Module</p>
        <h2>Book Your Tickets</h2>
      </div>

      <p className="panel-copy">
        Fill in all fields to reserve tickets. The form validates your inputs before
        sending the booking request to the backend.
      </p>

      <form className="booking-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your full name"
        />
        {errors.name ? <p className="field-error">{errors.name}</p> : null}

        <label htmlFor="email">Email ID</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />
        {errors.email ? <p className="field-error">{errors.email}</p> : null}

        <label htmlFor="department">Department</label>
        <input
          id="department"
          name="department"
          type="text"
          value={formData.department}
          onChange={handleChange}
          placeholder="Enter your department"
        />
        {errors.department ? <p className="field-error">{errors.department}</p> : null}

        <label htmlFor="tickets">Number of Tickets Required</label>
        <input
          id="tickets"
          name="tickets"
          type="number"
          min="1"
          max={event.availableTickets}
          value={formData.tickets}
          onChange={handleChange}
          placeholder="Enter number of tickets"
          disabled={isSoldOut}
        />
        {errors.tickets ? <p className="field-error">{errors.tickets}</p> : null}

        {apiMessage ? (
          <p className={apiMessage.includes("successfully") ? "form-message success" : "form-message error"}>
            {apiMessage}
          </p>
        ) : null}

        <div className="button-row">
          <button type="submit" disabled={isSubmitting || isSoldOut}>
            {isSubmitting ? "Processing..." : isSoldOut ? "Sold Out" : "Book Tickets"}
          </button>
          <button type="button" className="secondary-button" onClick={handleReset}>
            Reset Form
          </button>
        </div>
      </form>
    </section>
  );
}

export default BookingForm;
