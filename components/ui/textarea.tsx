import { forwardRef, type TextareaHTMLAttributes } from "react";
import clsx from "clsx";

export interface TextAreaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <div className="space-y-1">
        <textarea
          ref={ref}
          className={clsx(
            "w-full rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 text-base text-[var(--color-text)] outline-none transition focus:border-[var(--color-accent)] focus:bg-white focus:shadow-[0_5px_20px_rgba(0,0,0,0.06)]",
            "placeholder:text-[var(--color-muted)]",
            "min-h-[160px]",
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

TextArea.displayName = "TextArea";

export default TextArea;

