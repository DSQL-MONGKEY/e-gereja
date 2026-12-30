"use client";

import type { ComponentProps } from "react";
import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils";

interface SubmitButtonProps extends ComponentProps<"button"> {
  pendingLabel?: string;
  variant?: "primary" | "secondary";
}

export function SubmitButton({
  children,
  className,
  pendingLabel = "Menyimpan...",
  variant = "primary",
  ...props
}: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "btn disabled:cursor-wait disabled:opacity-70",
        variant === "secondary" ? "btn-secondary" : "btn-primary",
        className,
      )}
      {...props}
    >
      {pending ? pendingLabel : children}
    </button>
  );
}

interface ConfirmSubmitButtonProps extends ComponentProps<"button"> {
  message: string;
}

export function ConfirmSubmitButton({
  children,
  className,
  message,
  onClick,
  ...props
}: ConfirmSubmitButtonProps) {
  return (
    <button
      type="submit"
      className={cn("btn btn-ghost text-red-700 hover:text-red-800", className)}
      onClick={(event) => {
        if (!window.confirm(message)) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
      }}
      {...props}
    >
      {children}
    </button>
  );
}
