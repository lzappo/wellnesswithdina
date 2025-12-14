import React from 'react';
import Section from '../Section/Section';
import { FaAward, FaUsers, FaCheckCircle } from 'react-icons/fa';
import './About.css';

const About = () => {
  const stats = [
    { icon: <FaUsers />, number: '500+', label: 'Happy Clients' },
    { icon: <FaAward />, number: '10+', label: 'Years Experience' },
    { icon: <FaCheckCircle />, number: '95%', label: 'Success Rate' },
  ];

  return (
    <Section id="about" background="light">
      <div className="about">
        <div className="about__image">
          <div className="about__image-placeholder">
            <div className="about__image-bg"></div>
          </div>
        </div>
        <div className="about__content">
          <h2 className="about__title">Meet Dina</h2>
          <p className="about__subtitle">Your Personal Wellness Partner</p>
          <p className="about__text">
            Hi! I'm Dina, a certified fitness coach and wellness expert with a passion 
            for helping women achieve their health and fitness goals. With over 10 years 
            of experience, I've developed personalized programs that combine effective 
            workouts, sustainable nutrition, and mindset coaching.
          </p>
          <p className="about__text">
            My approach is holistic and compassionate, focusing on building healthy habits 
            that last a lifetime. Whether you're just starting your fitness journey or 
            looking to level up, I'm here to guide and support you every step of the way.
          </p>
          <div className="about__stats">
            {stats.map((stat, index) => (
              <div key={index} className="about__stat">
                <div className="about__stat-icon">{stat.icon}</div>
                <div className="about__stat-number">{stat.number}</div>
                <div className="about__stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;




