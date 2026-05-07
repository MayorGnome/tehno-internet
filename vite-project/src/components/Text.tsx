import React from "react";

type SizeType = "small" | "middle" | "large";
type ColorType = "primary" | "secondary" | "gold";

interface TextProps {
  size?: SizeType;
  color?: ColorType;
  text: string;
}

export const Text = (props: TextProps) => {
  const { size = "middle", color = "primary", text } = props;

  const classes = {
    colors: {
      primary: "text-nordic-text",
      secondary: "text-nordic-text-secondary",
      gold: "text-runic-gold",
    },
    sizes: {
      small: "text-sm tracking-wide",
      middle: "text-xl font-bold tracking-wider",
      large: "text-4xl font-black tracking-wider",
    },
  };

  return (
    <p className={`${classes.sizes[size]} ${classes.colors[color]}`}>
      {text}
    </p>
  );
};