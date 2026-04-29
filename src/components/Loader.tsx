import React from 'react';
import './Loader.css';
import coinsIcon from '../assets/icons8-stack-of-coins-50.gif';

const Loader: React.FC = () => {
  return (
    <div className="loader-overlay">
      <img src={coinsIcon} alt="Processing" className="loader-icon" />
      <p>Processing Payment...</p>
    </div>
  );
};

export default Loader;
