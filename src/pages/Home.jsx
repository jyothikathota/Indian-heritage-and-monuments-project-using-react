import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

export default function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <h1>Explore India's Heritage</h1>
          <p>
            Discover the beauty, history and culture of India’s
            most iconic monuments.
          </p>

          <div className="hero-buttons">
            <Link to="/monuments" className="btn-primary">
              Explore Monuments
            </Link>

            <Link to="/virtual-tour" className="btn-secondary">
              Virtual Tour
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Use This Platform?</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>🏛 Explore by State</h3>
            <p>Browse monuments state-wise with search & filters.</p>
          </div>

          <div className="feature-card">
            <h3>🎥 Virtual Tours</h3>
            <p>Experience monuments digitally from your home.</p>
          </div>

          <div className="feature-card">
            <h3>📝 Discussions</h3>
            <p>Share your thoughts and connect with others.</p>
          </div>

          <div className="feature-card">
            <h3>🧠 Quiz</h3>
            <p>Test your knowledge about Indian heritage.</p>
          </div>

        </div>
      </section>

    </div>
  );
}