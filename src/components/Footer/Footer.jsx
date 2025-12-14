import React from 'react';
import { FaHeart, FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__content">
          <div className="footer__brand">
            <h3 className="footer__logo">Wellness With Dina</h3>
            <p className="footer__tagline">
              Empowering women to achieve their health and fitness goals through 
              personalized coaching and holistic wellness.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" className="footer__social-link" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="#" className="footer__social-link" aria-label="Twitter">
                <FaTwitter />
              </a>
            </div>
          </div>
          <div className="footer__links">
            <div className="footer__column">
              <h4 className="footer__title">Quick Links</h4>
              <ul className="footer__list">
                <li><a href="#home" className="footer__link">Home</a></li>
                <li><a href="#about" className="footer__link">About</a></li>
                <li><a href="#services" className="footer__link">Services</a></li>
                <li><a href="#testimonials" className="footer__link">Testimonials</a></li>
              </ul>
            </div>
            <div className="footer__column">
              <h4 className="footer__title">Services</h4>
              <ul className="footer__list">
                <li><a href="#services" className="footer__link">Personal Training</a></li>
                <li><a href="#services" className="footer__link">Nutrition Coaching</a></li>
                <li><a href="#services" className="footer__link">Online Coaching</a></li>
                <li><a href="#services" className="footer__link">Group Classes</a></li>
              </ul>
            </div>
            <div className="footer__column">
              <h4 className="footer__title">Contact</h4>
              <ul className="footer__list">
                <li>
                  <a href="mailto:dina@wellnesswithdina.com" className="footer__link">
                    dina@wellnesswithdina.com
                  </a>
                </li>
                <li>
                  <a href="tel:+15551234567" className="footer__link">
                    (555) 123-4567
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {currentYear} Wellness With Dina. All rights reserved.
          </p>
          <p className="footer__made-with">
            Made with <FaHeart className="footer__heart" /> for health and wellness
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;




