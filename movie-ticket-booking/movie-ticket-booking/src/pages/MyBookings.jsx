import { useEffect, useState } from "react";
import { CalendarDays, MapPin, Ticket, XCircle } from "lucide-react";
import { cancelBooking, getBookings } from "../utils/storage";
import { Link } from "react-router-dom";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  useEffect(() => { setBookings(getBookings()); }, []);

  function handleCancel(id) {
    if (window.confirm("Are you sure you want to cancel this demo booking?")) setBookings(cancelBooking(id));
  }

  return (
    <main className="page-container my-bookings-page">
      <div className="section-heading"><div><span className="eyebrow">YOUR MOVIE DIARY</span><h1>My bookings</h1><p>All your upcoming movie plans, in one place.</p></div><Link className="primary-button" to="/">Book a movie</Link></div>
      {bookings.length ? <div className="booking-list">{bookings.map((booking) => (
        <article className="booking-history-card" key={booking.id}>
          <img src={booking.poster} alt="" onError={(e) => {e.currentTarget.src="https://placehold.co/100x140/202027/ffffff?text=Movie";}}/>
          <div className="history-main"><div className="history-title-row"><h3>{booking.movie}</h3><span className={`status-pill ${booking.status.toLowerCase()}`}>{booking.status}</span></div><p><MapPin size={14}/>{booking.theatre}, {booking.area}</p><p><CalendarDays size={14}/>{booking.date} · {booking.time}</p><p><Ticket size={14}/>Seats: {booking.seats.join(", ")}</p><small>Booking ID: {booking.id}</small></div>
          <div className="history-side"><strong>₹{booking.total}</strong>{booking.status === "Confirmed" && <button className="cancel-button" onClick={() => handleCancel(booking.id)}><XCircle size={14}/> Cancel booking</button>}</div>
        </article>
      ))}</div> : <div className="empty-state"><div className="empty-icon"><Ticket size={28}/></div><h2>No bookings yet</h2><p>Your next movie adventure is just a few clicks away.</p><Link className="primary-button" to="/">Explore movies</Link></div>}
    </main>
  );
}