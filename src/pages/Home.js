import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Modern Homes <br /> For Everyone.</h1>
          <p>Dwellix helps you find the perfect property with zero complexity. Simple, fast, and verified real estate at your fingertips.</p>
          <div className="hero-btns">
            <button className="btn primary" onClick={() => navigate("/properties")}>Start Exploring</button>
          </div>
        </div>
      </section>

      {/* MINIMAL FEATURES */}
      <section className="home-sections">
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Verified</h3>
            <p>Every listing is physically verified by our team.</p>
          </div>
          <div className="feature-card">
            <h3>Direct</h3>
            <p>Connect directly with owners without any middlemen.</p>
          </div>
          <div className="feature-card">
            <h3>Fast</h3>
            <p>Close deals 3x faster with our streamlined process.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
