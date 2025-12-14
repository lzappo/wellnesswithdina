import React from 'react';
import Section from '../Section/Section';
import Card from '../Card/Card';
import { FaStar } from 'react-icons/fa';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Lost 30 lbs',
      text: 'Dina completely transformed my approach to fitness and nutrition. Her personalized program helped me lose 30 pounds and gain confidence I never knew I had!',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'New Mom',
      text: 'As a new mom, I struggled to find time for myself. Dina\'s flexible online coaching fit perfectly into my schedule. I feel stronger and healthier than ever!',
      rating: 5,
    },
    {
      name: 'Jessica Chen',
      role: 'Marathon Runner',
      text: 'Training with Dina took my running to the next level. Her holistic approach to fitness and nutrition helped me achieve my first marathon PR!',
      rating: 5,
    },
    {
      name: 'Amanda White',
      role: 'Busy Professional',
      text: 'Dina taught me that fitness isn\'t about perfection, it\'s about consistency. Her guidance helped me build sustainable habits that work with my busy lifestyle.',
      rating: 5,
    },
    {
      name: 'Rachel Thompson',
      role: 'Fitness Enthusiast',
      text: 'I\'ve worked with many trainers, but Dina stands out. She genuinely cares about her clients and creates programs that are challenging yet achievable.',
      rating: 5,
    },
    {
      name: 'Michelle Davis',
      role: 'Wellness Journey',
      text: 'More than just a coach, Dina became my wellness partner. She helped me develop a positive relationship with food and exercise. Forever grateful!',
      rating: 5,
    },
  ];

  return (
    <Section id="testimonials" background="gradient">
      <div className="testimonials">
        <div className="testimonials__header">
          <h2 className="testimonials__title">Success Stories</h2>
          <p className="testimonials__subtitle">
            Real results from real women who transformed their lives
          </p>
        </div>
        <div className="testimonials__grid">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="testimonials__card">
              <div className="testimonials__rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="testimonials__star" />
                ))}
              </div>
              <p className="testimonials__text">"{testimonial.text}"</p>
              <div className="testimonials__author">
                <div className="testimonials__avatar">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="testimonials__name">{testimonial.name}</div>
                  <div className="testimonials__role">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Testimonials;




