// Adapted from the shadcn/ui New York input. See docs/licenses/shadcn.txt.
import type { ComponentProps } from "react";
export function Input({
  className = "",
  type,
  ...props
}: ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={`min-w-0 bg-transparent text-base disabled:cursor-not-allowed disabled:opacity-50 md:text-sm ${className}`}
      {...props}
    />
  );
}
