import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-col">
          <h3>Grace Eduvilla</h3>
          <p>Empowering Learning, Realizing Ambitions since 2022.</p>
          <div className="social-links">
             {/* സോഷ്യൽ മീഡിയ ലിങ്കുകൾ ഇവിടെ ചേർക്കുക */}
          </div>
        </div>
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/features">Features</Link></li>
            <li><Link to="/boards">Boards</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Contact Info</h3>
          <ul>
            <li><i className="fas fa-map-marker-alt"></i> Ernakulam, Maradu</li>
            <li><i className="fas fa-phone"></i> <a href="tel:+917736921608" className="contact-link">+91 7736921608</a></li>
            <li><i className="fas fa-envelope"></i> <a href="mailto:graceeduvilla@gmail.com" className="contact-link">graceeduvilla@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div className="copyright">
        <p>© 2025 Grace Eduvilla. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;