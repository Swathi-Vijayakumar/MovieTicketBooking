import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, CreditCard, MapPin } from "lucide-react";
import SeatSelection from "../components/SeatSelection";
import { saveBooking } from "../utils/storage";
import { getUser } from "../utils/storage";

export default function Booking() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [selection, setSelection] = useState(null);
  const [paymentDone, setPaymentDone] = useState(false);

  if (!state?.movie) return <main className="page-container"><div className="empty-state"><h2>No show selected</h2><p>Please choose a movie and showtime first.</p><button className="primary-button" onClick={() => navigate("/")}>Browse movies</button></div></main>;

  function continueToCheckout(seats, total) {
    setSelection({ seats, total });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function confirmBooking() {
    const booking = {
      id: `CB${Date.now().toString().slice(-8)}`,
      movie: state.movie.title,
      poster: state.movie.poster,
      date: state.date,
      theatre: state.theatre.name,
      area: state.theatre.area,
      time: state.time,
      seats: selection.seats,
      total: selection.total,
      status: "Confirmed",
      bookedAt: new Date().toISOString(),
      customer: getUser()?.name || "Guest"
    };
    saveBooking(booking);
    setPaymentDone(true);
    navigate("/confirmation", { state: { booking } });
  }

  return (
    <main className="page-container booking-page">
      <button className="back-link" onClick={() => navigate(-1)}><ArrowLeft size={16}/> Back to showtimes</button>
      <div className="checkout-heading"><span className="eyebrow">STEP 1 OF 2</span><h1>Select your seats</h1><p>Pick the seats where you'll enjoy the show.</p></div>
      <div className="checkout-layout">
        <div><SeatSelection onContinue={continueToCheckout}/></div>
        <aside className="order-card">
          <span className="eyebrow">YOUR ORDER</span><h3>{state.movie.title}</h3>
          <div className="order-line"><MapPin size={15}/><span>{state.theatre.name}, {state.theatre.area}</span></div>
          <div className="order-line"><span className="order-icon">◷</span><span>{new Date(`${state.date}T00:00:00`).toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" })} · {state.time}</span></div>
          <div className="order-divider"/>
          {selection ? <><div className="order-line"><span>Seats</span><strong>{selection.seats.join(", ")}</strong></div><div className="order-line"><span>Tickets ({selection.seats.length})</span><strong>₹{selection.total}</strong></div><div className="order-divider"/><div className="order-total"><span>Total amount</span><strong>₹{selection.total}</strong></div><button className="primary-button full-button" onClick={confirmBooking}><CreditCard size={16}/> Pay & confirm</button><p className="demo-note">Demo checkout — no real payment will be charged.</p></> : <p className="order-hint">Your seat and price details will appear here.</p>}
        </aside>
      </div>
    </main>
  );
}