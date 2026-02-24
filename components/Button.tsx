import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "outline" | "solid";
  children: React.ReactNode;
}

export function Button({ variant = "outline", children, className = "", ...props }: ButtonProps) {
  const baseClasses = "px-8 py-3 font-sans text-sm tracking-wide transition-all duration-200";
  
  const variantClasses = {
    outline: "border border-harbor-border hover:border-harbor-text/30 text-harbor-text",
    solid: "bg-harbor-text text-harbor-bg hover:bg-harbor-text/90",
  };
  
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
