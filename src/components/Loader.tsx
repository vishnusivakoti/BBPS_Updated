import React from 'react';
import './Loader.css';

const Loader: React.FC = () => {
  return (
    <div className="loader-overlay">
      <div className="loader-spinner"></div>
      <p>Processing...</p>
    </div>
  );
};

export default Loader;
