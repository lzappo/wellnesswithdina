import React, { useState } from 'react';
import Section from '../Section/Section';
import Button from '../Button/Button';
import Card from '../Card/Card';
import { FaEnvelope, FaPhone, FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    alert('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <Section id="contact" background="light">
      <div className="contact">
        <div className="contact__header">
          <h2 className="contact__title">Let's Start Your Journey</h2>
          <p className="contact__subtitle">
            Ready to transform your life? Get in touch and let's create your personalized wellness plan
          </p>
        </div>
        <div className="contact__content">
          <Card className="contact__form-card">
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__form-group">
                <label htmlFor="name" className="contact__label">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="contact__input"
                  required
                  placeholder="Your full name"
                />
              </div>
              <div className="contact__form-group">
                <label htmlFor="email" className="contact__label">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="contact__input"
                  required
                  placeholder="your@email.com"
                />
              </div>
              <div className="contact__form-group">
                <label htmlFor="phone" className="contact__label">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="contact__input"
                  placeholder="(555) 123-4567"
                />
              </div>
              <div className="contact__form-group">
                <label htmlFor="message" className="contact__label">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="contact__textarea"
                  required
                  rows="5"
                  placeholder="Tell me about your fitness goals..."
                ></textarea>
              </div>
              <Button type="submit" variant="primary" size="large" className="contact__submit">
                Send Message
              </Button>
            </form>
          </Card>
          <div className="contact__info">
            <Card className="contact__info-card">
              <h3 className="contact__info-title">Contact Information</h3>
              <div className="contact__info-item">
                <FaEnvelope className="contact__info-icon" />
                <div>
                  <div className="contact__info-label">Email</div>
                  <a href="mailto:dina@wellnesswithdina.com" className="contact__info-link">
                    dina@wellnesswithdina.com
                  </a>
                </div>
              </div>
              <div className="contact__info-item">
                <FaPhone className="contact__info-icon" />
                <div>
                  <div className="contact__info-label">Phone</div>
                  <a href="tel:+15551234567" className="contact__info-link">
                    (555) 123-4567
                  </a>
                </div>
              </div>
            </Card>
            <Card className="contact__social-card">
              <h3 className="contact__social-title">Follow My Journey</h3>
              <div className="contact__social-links">
                <a href="#" className="contact__social-link" aria-label="Instagram">
                  <FaInstagram />
                </a>
                <a href="#" className="contact__social-link" aria-label="Facebook">
                  <FaFacebookF />
                </a>
                <a href="#" className="contact__social-link" aria-label="Twitter">
                  <FaTwitter />
                </a>
              </div>
              <p className="contact__social-text">
                Join our community and get daily fitness tips, motivation, and wellness advice!
              </p>
            </Card>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;




