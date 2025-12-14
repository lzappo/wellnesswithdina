import React from 'react';
import './Section.css';

const Section = ({ 
  children, 
  id, 
  className = '', 
  background = 'white',
  ...props 
}) => {
  return (
    <section 
      id={id} 
      className={`section section--${background} ${className}`} 
      {...props}
    >
      <div className="section__container">
        {children}
      </div>
    </section>
  );
};

export default Section;



