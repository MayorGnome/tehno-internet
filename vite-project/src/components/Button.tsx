import React, { useState } from "react";

type SizeType = "small" | "middle" | "large";
type ColorType = "primary" | "secondary" | "danger";

interface ButtonProps {
  size?: SizeType;
  color?: ColorType;
  title: string;
  onClick: () => void;
  children?: React.JSX.Element;
  disabled?: boolean;
  fullWidth?: boolean;
}

export const Button = (props: ButtonProps) => {
  const { 
    size = "middle", 
    color = "primary", 
    title, 
    onClick, 
    disabled = false,
    fullWidth = false
  } = props;
  
  const [isPressed, setIsPressed] = useState(false);

  const handleMouseDown = () => {
    if (!disabled) setIsPressed(true);
  };

  const handleMouseUp = () => {
    setIsPressed(false);
  };

  const handleClick = (e: React.MouseEvent) => {
    if (!disabled) {
      onClick();
    }
  };

  const baseClasses = `
    flex items-center justify-center rounded-md h-[40px] px-5 py-2 
    cursor-pointer transition-all duration-200 ease-out font-bold tracking-wide uppercase text-sm
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 active:scale-95'}
    ${isPressed ? 'scale-95' : 'scale-100'}
    ${fullWidth ? 'w-full' : 'w-auto'}
  `;

  const classes = {
    colors: {
      primary: {
        button: "bg-runic-gold hover:bg-runic-gold-dark text-nordic-dark shadow-md hover:shadow-glow",
        text: "text-nordic-dark",
      },
      secondary: {
        button: "bg-nordic-gray hover:bg-nordic-gray-light text-nordic-text border border-runic-gold/30",
        text: "text-nordic-text",
      },
      danger: {
        button: "bg-nordic-red hover:bg-nordic-red-dark text-nordic-text",
        text: "text-nordic-text",
      },
    },
    sizes: {
      small: "rounded-md text-xs px-3 py-1 h-[32px]",
      middle: "rounded-md text-sm px-5 py-2 h-[40px]",
      large: "rounded-lg text-base px-7 py-3 h-[48px]",
    },
  };

  return (
    <button
      className={`${baseClasses} ${classes.sizes[size]} ${classes.colors[color].button}`}
      onClick={handleClick}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      disabled={disabled}
    >
      <span className={classes.colors[color].text}>{title}</span>
    </button>
  );
};