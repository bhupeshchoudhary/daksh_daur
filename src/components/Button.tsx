import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "gold" | "outline";
  size?: "sm" | "md" | "lg";
};

export default function Button({
  children,
  variant = "gold",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const sizes = {
    sm: "px-5 py-2 text-xs",
    md: "px-8 py-3 text-xs",
    lg: "px-10 py-4 text-sm",
  };

  const variants = {
    gold: "gold-gradient text-navy-dark font-bold uppercase tracking-[0.15em] hover:brightness-110 shadow-md shadow-navy-dark/10",

    outline:
      "border border-gold/60 bg-white/10 text-navy-dark font-medium uppercase tracking-[0.15em] hover:bg-gold/10 hover:border-gold backdrop-blur-sm",
  };

  return (
    <button
      className={`inline-flex items-center justify-center transition-all duration-300 ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}