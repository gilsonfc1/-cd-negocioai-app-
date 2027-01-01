"use client";

import { useFormStatus } from "react-dom";

export function AuthSubmitButton({
  children,
  pendingLabel,
  variant = "primary",
}: {
  children: string;
  pendingLabel: string;
  variant?: "primary" | "secondary";
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      className={
        variant === "primary"
          ? "h-[42px] rounded-[10px] bg-gold text-sm font-bold text-ink disabled:opacity-60"
          : "h-[42px] rounded-[10px] border border-border bg-bg text-sm font-semibold text-ink-soft disabled:opacity-60"
      }
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
