import { useMemo, useState } from "react";
import { Search, MapPin, ChevronDown, Sparkles } from "lucide-react";
import { movies } from "../data/movies";
import MovieCard from "../components/MovieCard";

export default function Home() {
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("All");
  const filteredMovies = useMemo(() => movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase()) &&
    (language === "All" || movie.language === language)
  ), [search, language]);

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow"><Sparkles size={14} /> YOUR NEXT BIG SCREEN EXPERIENCE</span>
          <h1>Movies are better<br />on the <em>big screen.</em></h1>
          <p>Find your favourite movie, pick your seats, and let the good times roll.</p>
          <a href="#now-showing" className="primary-button hero-button">Explore movies</a>
        </div>
        <div className="hero-art"><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-ticket"><span>ADMIT ONE</span><strong>YOUR<br/>MOVIE<br/>NIGHT</strong><small>GOOD TIMES AHEAD</small></div></div>
        <div className="hero-bottom"><span><MapPin size={15}/> Chennai</span><span>Discover. Book. Enjoy.</span></div>
      </section>

      <section className="content-section" id="now-showing">
        <div className="section-heading">
          <div><span className="eyebrow">CURATED FOR YOU</span><h2>Now showing</h2><p>Big stories. Bigger experiences.</p></div>
          <div className="filters">
            <label className="search-box"><Search size={17}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search movies..." /></label>
            <label className="select-box"><select value={language} onChange={(e) => setLanguage(e.target.value)}><option>All</option><option>English</option><option>Tamil</option></select><ChevronDown size={15}/></label>
          </div>
        </div>
        {filteredMovies.length ? <div className="movie-grid">{filteredMovies.map((movie) => <MovieCard movie={movie} key={movie.id}/>)}</div> : <div className="empty-state"><Search size={30}/><h3>No movies found</h3><p>Try another title or language.</p></div>}
      </section>
      <section className="promo-strip"><div><span className="eyebrow">MAKE IT A MOVIE NIGHT</span><h2>Great seats. Great stories. Great memories.</h2></div><span className="promo-star">✳</span></section>
    </main>
  );
}