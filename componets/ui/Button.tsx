import React from 'react';

interface ButtonProps {
  label: string;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  classNames?: string
}

const Button = ({ label, variant = 'primary', onClick ,classNames}: ButtonProps) => {
  // Base styles (Size, Font, Shadow)
  const baseStyles = " cursor-pointer    font-['Poppins']  font-medium leading-[30px]  transition-all duration-200 hover:shadow-[0px_18px_40px_-12px_#FBE18F] active:scale-95";

  // Variant specific styles
  const variants = {
    primary: "bg-gradient-to-r from-[#FCC822] to-[#FFCD2E] text-white border-none",
    secondary: "bg-white text-[#FCC822] border border-[#FCC822] font-normal"
  };

  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${classNames}`}
    >
      {label}
    </button>
  );
};

export default Button;