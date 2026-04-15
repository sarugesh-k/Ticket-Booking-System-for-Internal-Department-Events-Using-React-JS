import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.resolve(__dirname, "../client/dist");

app.use(cors());
app.use(express.json());

const eventDetails = {
  id: 1,
  eventName: "InnovateX Technical Seminar 2026",
  departmentName: "Department of Computer Science and Engineering",
  eventDate: "2026-04-25",
  eventTime: "10:00 AM - 1:00 PM",
  venue: "Main Seminar Hall",
  ticketPrice: 150,
  availableTickets: 120,
  description:
    "A department-level seminar featuring project demos, expert talks, and networking for students and faculty."
};

const bookings = [];

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const normalizeText = (value) => String(value).trim().replace(/\s+/g, " ");

const serializeEvent = () => ({
  ...eventDetails,
  totalBookedTickets: bookings.reduce((total, booking) => total + booking.tickets, 0)
});

const validateBookingInput = ({ name, email, department, tickets }) => {
  const normalizedName = normalizeText(name);
  const normalizedEmail = normalizeText(email).toLowerCase();
  const normalizedDepartment = normalizeText(department);
  const parsedTickets = Number(tickets);

  if (!normalizedName || !normalizedEmail || !normalizedDepartment || tickets === undefined || tickets === null || tickets === "") {
    return { error: "All fields are required." };
  }

  if (!isValidEmail(normalizedEmail)) {
    return { error: "Please enter a valid email address." };
  }

  if (!Number.isInteger(parsedTickets) || parsedTickets <= 0) {
    return { error: "Number of tickets must be a positive whole number." };
  }

  if (parsedTickets > eventDetails.availableTickets) {
    return { error: `Only ${eventDetails.availableTickets} ticket(s) are available right now.` };
  }

  return {
    parsedData: {
      name: normalizedName,
      email: normalizedEmail,
      department: normalizedDepartment,
      tickets: parsedTickets
    }
  };
};

app.get("/api/event", (_req, res) => {
  res.json(serializeEvent());
});

app.get("/api/bookings", (_req, res) => {
  res.json(bookings);
});

app.post("/api/book", (req, res) => {
  const { error, parsedData } = validateBookingInput(req.body);

  if (error) {
    return res.status(400).json({ message: error });
  }

  const booking = {
    id: bookings.length + 1,
    ...parsedData,
    eventName: eventDetails.eventName,
    totalAmount: parsedData.tickets * eventDetails.ticketPrice,
    bookedAt: new Date().toISOString()
  };

  bookings.push(booking);
  eventDetails.availableTickets -= parsedData.tickets;

  return res.status(201).json({
    message: "Booking confirmed successfully.",
    booking,
    event: serializeEvent()
  });
});

if (process.env.NODE_ENV === "production") {
  app.use(express.static(clientDistPath));

  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api")) {
      next();
      return;
    }

    res.sendFile(path.join(clientDistPath, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
