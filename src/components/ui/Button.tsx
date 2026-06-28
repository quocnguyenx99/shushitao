import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-heading transition-all duration-200 border-2 border-nori select-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-nori active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0 disabled:active:shadow-playful";

  const variants = {
    primary: "bg-salmon text-white hover:bg-salmon-dark shadow-playful hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-playful-lg",
    secondary: "bg-white text-nori hover:bg-taco shadow-playful hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-playful-lg",
    accent: "bg-wasabi text-nori hover:bg-wasabi-dark shadow-playful hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-playful-lg",
    danger: "bg-chili text-white hover:bg-chili-dark shadow-playful hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-playful-lg",
    ghost: "bg-transparent border-transparent text-nori hover:bg-nori/5 active:bg-nori/10 shadow-none active:translate-y-0 active:translate-x-0",
  };

  const sizes = {
    sm: "px-4 py-1.5 text-sm rounded-full",
    md: "px-6 py-2.5 text-base rounded-full",
    lg: "px-8 py-3.5 text-lg rounded-full",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
