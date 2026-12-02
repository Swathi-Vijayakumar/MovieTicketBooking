import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Booking from "./pages/Booking";
import Confirmation from "./pages/Confirmation";
import MyBookings from "./pages/MyBookings";
import Login from "./pages/Login";

function Footer() {
  return <footer className="footer"><div className="footer-brand">cine<span>book</span></div><p>Made for movie lovers. This is a demo booking application.</p><small>© {new Date().getFullYear()} CineBook. All rights reserved.</small></footer>;
}

export default function App() {
  return <div className="app-shell"><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/movie/:id" element={<MovieDetails/>}/><Route path="/booking" element={<Booking/>}/><Route path="/confirmation" element={<Confirmation/>}/><Route path="/my-bookings" element={<MyBookings/>}/><Route path="/login" element={<Login/>}/><Route path="*" element={<Home/>}/></Routes><Footer/></div>;
}