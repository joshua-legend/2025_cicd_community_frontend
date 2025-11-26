import { forwardRef, type InputHTMLAttributes } from "react";
import clsx from "clsx";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <div className="space-y-1">
        <input
          ref={ref}
          className={clsx(
            "w-full rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3 text-base text-[var(--color-text)] outline-none transition focus:border-[var(--color-accent)] focus:bg-white focus:shadow-[0_5px_20px_rgba(0,0,0,0.06)]",
            "placeholder:text-[var(--color-muted)]",
            error && "!border-[#ff4d4f]",
            className,
          )}
          {...props}
        />
        {error ? (
          <p className="text-sm font-medium text-[#ff4d4f]">{error}</p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;

