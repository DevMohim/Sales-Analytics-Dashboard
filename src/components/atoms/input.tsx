"use client";

import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends ComponentPropsWithRef<"input"> {
  /** Marks the input as invalid for styling and assistive technology. */
  invalid?: boolean;
}

/** Accessible text input with consistent dashboard styling. */
export function Input({
  invalid = false,
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: InputProps) {
  return (
    <input
      aria-invalid={ariaInvalid ?? (invalid || undefined)}
      className={cn(
        "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400",
        "focus-visible:border-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30",
        "disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500",
        "aria-invalid:border-red-500 aria-invalid:focus-visible:ring-red-500/30",
        className,
      )}
      {...props}
    />
  );
}
