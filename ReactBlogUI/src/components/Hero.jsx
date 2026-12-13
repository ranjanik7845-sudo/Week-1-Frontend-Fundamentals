
import React from "react";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-label">
          ✦ A COMMUNITY OF KINDNESS
        </span>

        <h1>
          Together, We Can
          <br />
          Make a <span>Difference.</span>
        </h1>

        <p>
          Every small act of kindness creates a powerful change.
          Explore inspiring stories, spread awareness and help
          build a better society.
        </p>

        <div className="hero-buttons">
          <a href="#stories" className="primary-button">
            Explore Stories →
          </a>

          <a href="#about" className="secondary-button">
            Our Mission
          </a>
        </div>

        <div className="hero-note">
          <span>♡</span>
          Small Acts. Big Changes.
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1000"
          alt="Community volunteers helping people"
        />

        <div className="image-caption">
          <span>♡</span>
          Kindness makes the world better.
        </div>
      </div>
    </section>
  );
}

export default Hero;
