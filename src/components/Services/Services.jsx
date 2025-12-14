import React from 'react';
import Section from '../Section/Section';
import Card from '../Card/Card';
import Button from '../Button/Button';
import { FaDumbbell, FaAppleAlt, FaHeart, FaUsers, FaVideo, FaClipboardCheck } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaDumbbell />,
      title: 'Personal Training',
      description: 'One-on-one customized workout programs tailored to your fitness level and goals.',
      features: ['Custom workout plans', 'Form correction', 'Progress tracking'],
    },
    {
      icon: <FaAppleAlt />,
      title: 'Nutrition Coaching',
      description: 'Personalized meal plans and nutritional guidance to fuel your body right.',
      features: ['Custom meal plans', 'Macro tracking', 'Recipe ideas'],
    },
    {
      icon: <FaHeart />,
      title: 'Wellness Programs',
      description: 'Holistic approach to health including mindset, stress management, and lifestyle.',
      features: ['Mindset coaching', 'Habit building', 'Lifestyle optimization'],
    },
    {
      icon: <FaUsers />,
      title: 'Group Classes',
      description: 'Fun and energetic group sessions for motivation and community support.',
      features: ['Live classes', 'Community support', 'Variety of workouts'],
    },
    {
      icon: <FaVideo />,
      title: 'Online Coaching',
      description: 'Train with me from anywhere with virtual coaching and support.',
      features: ['Video consultations', 'App access', '24/7 support'],
    },
    {
      icon: <FaClipboardCheck />,
      title: 'Transformation Program',
      description: 'Complete 12-week transformation journey with full support and accountability.',
      features: ['12-week program', 'Full nutrition guide', 'Weekly check-ins'],
      featured: true,
    },
  ];

  return (
    <Section id="services" background="white">
      <div className="services">
        <div className="services__header">
          <h2 className="services__title">My Services</h2>
          <p className="services__subtitle">
            Choose the perfect program to kickstart your wellness journey
          </p>
        </div>
        <div className="services__grid">
          {services.map((service, index) => (
            <Card 
              key={index} 
              variant={service.featured ? 'featured' : 'default'}
              className="services__card"
            >
              <div className="services__icon">{service.icon}</div>
              <h3 className="services__card-title">{service.title}</h3>
              <p className="services__card-description">{service.description}</p>
              <ul className="services__features">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="services__feature">✓ {feature}</li>
                ))}
              </ul>
              <Button 
                href="#contact" 
                variant={service.featured ? 'outline' : 'primary'} 
                size="small"
                className="services__button"
              >
                Learn More
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Services;




