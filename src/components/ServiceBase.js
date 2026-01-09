import React from 'react';
import './ServiceBase.css';

const ServiceBase = ({ title, children }) => {
  return (
    <div className="service-container">
      <h2 className="service-title">{title}</h2>
      <div className="service-content">
        {children}
      </div>
    </div>
  );
};

export default ServiceBase;

