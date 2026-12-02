import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Film } from "lucide-react";
import { saveUser } from "../utils/storage";

export default function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) { setError("Please enter your name and email."); return; }
    saveUser({ name: name.trim(), email: email.trim() });
    navigate("/");
    window.location.reload();
  }

  return <main className="auth-page"><form className="auth-card" onSubmit={handleSubmit}><div className="auth-logo"><Film size={24}/></div><span className="eyebrow">WELCOME TO CINEBOOK</span><h1>Let's get you<br/><em>in the picture.</em></h1><p>Sign in to keep all your movie plans together.</p><label>Your name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" /></label><label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"/></label>{error && <p className="form-error">{error}</p>}<button className="primary-button full-button" type="submit">Continue</button><small className="demo-note">Demo sign-in only. No password or real account is created.</small><Link to="/" className="text-link">← Back to movies</Link></form></main>;
}