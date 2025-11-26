import { forwardRef, type ButtonHTMLAttributes } from "react";
import clsx from "clsx";
import { Slot } from "@radix-ui/react-slot";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  asChild?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-[var(--color-accent)] text-white shadow-[0_8px_20px_rgba(255,45,85,0.3)] hover:brightness-105 active:scale-95",
  secondary: "bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)] hover:border-transparent hover:bg-[rgba(0,0,0,0.03)]",
  ghost: "bg-transparent text-[var(--color-text)] hover:bg-[rgba(0,0,0,0.04)]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-base",
  lg: "h-12 px-6 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, variant = "primary", size = "md", fullWidth, isLoading, disabled, asChild, type = "button", ...rest }, ref) => {
    const Component = asChild ? Slot : "button";
    const isDisabled = disabled || isLoading;
    return (
      <Component
        ref={ref}
        className={clsx(
          "rounded-full font-semibold transition-all duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]",
          "active:scale-[0.97]",
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && "w-full",
          isDisabled && "cursor-not-allowed opacity-60 hover:brightness-100 active:scale-100",
          className
        )}
        {...(!asChild && { disabled: isDisabled, type })}
        {...rest}
      >
        {asChild ? children : isLoading ? "..." : children}
      </Component>
    );
  }
);

Button.displayName = "Button";

export default Button;
