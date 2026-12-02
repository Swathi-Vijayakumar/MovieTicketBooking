import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CalendarDays, Clock3, Star, Ticket } from "lucide-react";
import { movies, theatres, showtimes } from "../data/movies";

export default function MovieDetails() {
  const { id } = useParams();
  const movie = movies.find((item) => item.id === Number(id));
  const navigate = useNavigate();
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [theatre, setTheatre] = useState(theatres[0].id);
  const [time, setTime] = useState("");

  if (!movie) return <main className="page-container"><div className="empty-state"><h2>Movie not found</h2><button className="primary-button" onClick={() => navigate("/")}>Back to movies</button></div></main>;

  return (
    <main className="movie-detail-page">
      <section className="detail-hero" style={{ backgroundImage: `linear-gradient(90deg, #101014 5%, rgba(16,16,20,.86) 48%, rgba(16,16,20,.25)), url(${movie.backdrop})` }}>
        <div className="detail-content">
          <span className="eyebrow">NOW SHOWING · {movie.release}</span>
          <h1>{movie.title}</h1>
          <div className="detail-tags"><span>{movie.certificate}</span><span>{movie.genre}</span><span>{movie.duration}</span><span>{movie.language}</span></div>
          <div className="detail-rating"><Star size={17} fill="currentColor"/> {movie.rating} <span>Audience rating</span></div>
          <p>{movie.description}</p>
        </div>
      </section>
      <section className="booking-section">
        <div className="section-heading compact-heading"><div><span className="eyebrow">MAKE IT OFFICIAL</span><h2>Book your tickets</h2><p>Choose a date, theatre and showtime.</p></div></div>
        <div className="booking-controls">
          <div className="control-group"><label><CalendarDays size={16}/> Select date</label><input type="date" min={new Date().toISOString().slice(0,10)} value={date} onChange={(e) => setDate(e.target.value)}/></div>
          <div className="control-group"><label><Ticket size={16}/> Select theatre</label><select value={theatre} onChange={(e) => setTheatre(Number(e.target.value))}>{theatres.map((item) => <option value={item.id} key={item.id}>{item.name} — {item.area}</option>)}</select></div>
        </div>
        <div className="showtime-heading"><h3>Available showtimes</h3><span><Clock3 size={14}/> All times local</span></div>
        <div className="showtime-grid">{showtimes.map((show) => <button key={show} onClick={() => setTime(show)} className={`showtime ${time === show ? "active" : ""}`}>{show}<small>2D · English/Tamil</small></button>)}</div>
        <div className="booking-bottom"><span>{time ? `Selected: ${time}` : "Select a showtime to continue"}</span><button className="primary-button" disabled={!time} onClick={() => navigate("/booking", { state: { movie, date, theatre: theatres.find((item) => item.id === theatre), time } })}>Choose seats <span>→</span></button></div>
      </section>
    </main>
  );
}