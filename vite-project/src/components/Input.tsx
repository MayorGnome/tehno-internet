import React from "react";

type SizeType = "small" | "middle" | "large";
type ColorType = "primary" | "secondary";
type InputType = "text" | "email" | "password" | "number";

interface InputProps {
  size?: SizeType;
  color?: ColorType;
  type?: InputType;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}

export const Input = (props: InputProps) => {
  const { 
    size = "middle", 
    color = "primary", 
    type = "text",
    placeholder, 
    value, 
    onChange, 
    disabled = false 
  } = props;

  const defaultClass = `
    rounded-md w-full px-4 py-2 
    cursor-text transition-all duration-200
    disabled:opacity-50 disabled:cursor-not-allowed
    focus:outline-none focus:ring-2
  `;

  const classes = {
    colors: {
      primary: {
        input: "bg-nordic-card border border-runic-gold/40 text-nordic-text placeholder-nordic-text-secondary/50 focus:border-runic-gold focus:ring-runic-gold/30",
      },
      secondary: {
        input: "bg-nordic-dark border border-nordic-gray text-nordic-text placeholder-nordic-text-secondary/50 focus:border-runic-gold focus:ring-runic-gold/30",
      },
    },
    sizes: {
      small: "text-sm px-3 py-1 h-[32px]",
      middle: "text-base px-4 py-2 h-[40px]",
      large: "text-lg px-5 py-3 h-[48px]",
    },
  };

  return (
    <input
      type={type}
      className={`
        ${defaultClass}
        ${classes.sizes[size]}
        ${classes.colors[color].input}
      `}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
    />
  );
};