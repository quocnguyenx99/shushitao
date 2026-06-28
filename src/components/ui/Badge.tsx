import React from "react";

interface BadgeProps {
  variant?: "primary" | "secondary" | "wasabi" | "chili" | "taco" | "avocado";
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = "primary",
  children,
  className = "",
}) => {
  const baseStyles =
    "inline-flex items-center px-3 py-1 text-xs font-heading border-2 border-nori rounded-full select-none";

  const variants = {
    primary: "bg-salmon text-white",
    secondary: "bg-white text-nori",
    wasabi: "bg-wasabi text-nori",
    chili: "bg-chili text-white",
    taco: "bg-taco text-nori",
    avocado: "bg-avocado text-white",
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
