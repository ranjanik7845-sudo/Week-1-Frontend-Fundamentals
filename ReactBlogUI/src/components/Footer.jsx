
import React from "react";

function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-main">
        <div className="footer-brand">
          <h2>♡ HumanityHub.</h2>
          <p>
            Inspiring kindness, spreading awareness and
            creating a better tomorrow through small acts
            of humanity.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#stories">Our Stories</a>
        </div>

        <div className="footer-links">
          <h3>Our Purpose</h3>
          <a href="#about">About Us</a>
          <a href="#stories">Social Awareness</a>
          <a href="#categories">Community Care</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 HumanityHub. All Rights Reserved.</p>
        <p>Made with ♡ for Humanity.</p>
      </div>
    </footer>
  );
}

export default Footer;
