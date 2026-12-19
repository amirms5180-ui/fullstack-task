"use client";

import { useRef, type ComponentProps, type ReactNode } from "react";

type Props = {
  label: string;
  icon?: ReactNode;
  error?: string;
} & ComponentProps<"input">;

export default function FormField({
  label,
  icon,
  error,
  id,
  type,
  className = "",
  ref,
  ...props
}: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const isDate = type === "date";

  const setRefs = (el: HTMLInputElement | null) => {
    inputRef.current = el;
    if (typeof ref === "function") {
      ref(el);
    } else if (ref) {
      ref.current = el;
    }
  };

  const handleIconClick = () => {
    if (!isDate) return;
    inputRef.current?.showPicker?.();
    inputRef.current?.focus();
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-caption-3 text-black-04">
        {label}
      </label>

      <div
        className={`flex h-10 items-center gap-2 rounded-xl border bg-white px-3 text-black-07 focus-within:border-primary-05 ${
          error ? "border-error-05" : "border-black-10"
        }`}
      >
        {icon && (
          <button
            type="button"
            onClick={handleIconClick}
            tabIndex={-1}
            aria-label={isDate ? `Open ${label} picker` : undefined}
            className={`flex shrink-0 items-center justify-center ${
              isDate ? "cursor-pointer" : "pointer-events-none"
            }`}
          >
            {icon}
          </button>
        )}
        <input
          ref={setRefs}
          id={id}
          type={type}
          className={`w-full min-w-0 bg-transparent text-body-sm text-black-02 outline-none placeholder:text-black-08 ${
            isDate
              ? "[&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
              : ""
          } ${className}`}
          {...props}
        />
      </div>

      {error && <p className="text-caption-3 text-error-05">{error}</p>}
    </div>
  );
}
