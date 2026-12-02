import { Link } from "react-router-dom";
import { Star, Clock } from "lucide-react";

export default function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <Link to={`/movie/${movie.id}`} className="poster-wrap">
        <img src={movie.poster} alt={`${movie.title} poster`} onError={(e) => { e.currentTarget.src = "https://placehold.co/500x750/202027/ffffff?text=Movie+Poster"; }} />
        <span className="rating"><Star size={13} fill="currentColor" /> {movie.rating}</span>
        <span className="poster-cta">Book tickets</span>
      </Link>
      <div className="movie-info">
        <Link to={`/movie/${movie.id}`} className="movie-title">{movie.title}</Link>
        <p>{movie.genre}</p>
        <div className="movie-meta"><span>{movie.language}</span><span><Clock size={13} /> {movie.duration}</span></div>
      </div>
    </article>
  );
}