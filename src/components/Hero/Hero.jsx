import React from 'react';
import Button from '../Button/Button';
import { FaDumbbell, FaAppleAlt, FaHeart } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <h1 className="hero__title">
            Transform Your Life with
            <span className="hero__title--gradient"> Wellness With Dina</span>
          </h1>
          <p className="hero__description">
            Personalized fitness coaching, nutrition guidance, and wellness programs 
            designed to help you achieve your health goals and become the best version of yourself.
          </p>
          <div className="hero__buttons">
            <Button href="#contact" variant="primary" size="large">
              Start Your Journey
            </Button>
            <Button href="#services" variant="outline" size="large">
              Explore Services
            </Button>
          </div>
          <div className="hero__features">
            <div className="hero__feature">
              <FaDumbbell className="hero__feature-icon" />
              <span>Personal Training</span>
            </div>
            <div className="hero__feature">
              <FaAppleAlt className="hero__feature-icon" />
              <span>Nutrition Plans</span>
            </div>
            <div className="hero__feature">
              <FaHeart className="hero__feature-icon" />
              <span>Wellness Coaching</span>
            </div>
          </div>
        </div>
        <div className="hero__image">
          <div className="hero__image-placeholder">
            <div className="hero__image-circle hero__image-circle--1"></div>
            <div className="hero__image-circle hero__image-circle--2"></div>
            <div className="hero__image-circle hero__image-circle--3"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;




