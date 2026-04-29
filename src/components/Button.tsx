import React from 'react';
import './Button.css';

interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  color: string;
  hoverColor: string;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, color, hoverColor, disabled = false }) => {
  return (
    <button
      className="custom-button"
      onClick={onClick}
      disabled={disabled}
      style={{
        '--button-color': color,
        '--button-hover-color': hoverColor,
      } as React.CSSProperties}
    >
      {children}
    </button>
  );
};

export default Button;
