import { Link, useLocation, useNavigate } from "react-router-dom";
import { CheckCircle2, Download, Home, Ticket } from "lucide-react";

export default function Confirmation() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const booking = state?.booking;
  if (!booking) return <main className="page-container"><div className="empty-state"><h2>Booking details unavailable</h2><Link className="primary-button" to="/my-bookings">View my bookings</Link></div></main>;

  function downloadTicket() {
    const content = [
      "CINEBOOK — E-TICKET", `Booking ID: ${booking.id}`, `Movie: ${booking.movie}`,
      `Theatre: ${booking.theatre}, ${booking.area}`, `Date: ${booking.date}`,
      `Showtime: ${booking.time}`, `Seats: ${booking.seats.join(", ")}`,
      `Total: ₹${booking.total}`, `Status: ${booking.status}`
    ].join("\\n");
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = `CineBook-${booking.id}.txt`; anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="confirmation-page">
      <div className="success-mark"><CheckCircle2 size={42}/></div>
      <span className="eyebrow">THAT'S A WRAP</span>
      <h1>Your tickets are <em>confirmed!</em></h1>
      <p className="confirmation-subtitle">Your movie night is officially on. Have a great show!</p>
      <section className="ticket-card">
        <div className="ticket-top"><div><span className="eyebrow">CINEBOOK E-TICKET</span><h2>{booking.movie}</h2></div><img src={booking.poster} alt="" onError={(e) => {e.currentTarget.style.display="none";}}/></div>
        <div className="ticket-details">
          <div><small>BOOKING ID</small><strong>{booking.id}</strong></div>
          <div><small>DATE & TIME</small><strong>{booking.date} · {booking.time}</strong></div>
          <div><small>THEATRE</small><strong>{booking.theatre}, {booking.area}</strong></div>
          <div><small>SEATS</small><strong>{booking.seats.join(", ")}</strong></div>
        </div>
        <div className="ticket-total"><span>Total paid (demo)</span><strong>₹{booking.total}</strong></div>
        <div className="ticket-perforation"><span/><span/></div>
        <div className="ticket-footer"><Ticket size={17}/> Please arrive 15 minutes before the show.</div>
      </section>
      <div className="confirmation-actions"><button className="primary-button" onClick={downloadTicket}><Download size={16}/> Download ticket</button><button className="secondary-button" onClick={() => navigate("/my-bookings")}>My bookings</button><Link className="text-link" to="/"><Home size={15}/> Back home</Link></div>
    </main>
  );
}