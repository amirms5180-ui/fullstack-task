"use client";
import { useRef, useState, type ComponentProps, type ReactNode } from "react";

type Props = {
  label: string;
  icon: ReactNode;
  placeholder?: string;
  error?: string;
} & ComponentProps<"input">;

export default function DateField({
  label,
  icon,
  placeholder = "Select Date",
  error,
  id,
  onChange,
  ...props
}: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [value, setValue] = useState("");

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-black-04 text-sm">
        {label}
      </label>

      <div className="relative">
        <button
          type="button"
          onClick={() => inputRef.current?.showPicker()}
          className={`flex h-9 w-full items-center justify-between rounded-lg border bg-white px-3 text-xs ${
            error ? "border-error-05" : "border-black-10"
          }`}
        >
          <span className={value ? "text-black-02" : "text-black-08"}>
            {value || placeholder}
          </span>
          {icon}
        </button>

        <input
          id={id}
          type="date"
          {...props}
          onChange={(e) => {
            setValue(e.target.value);
            onChange?.(e); // register هم باخبر بشه
          }}
          ref={(el) => {
            inputRef.current = el;
            const r = props.ref;
            if (typeof r === "function") r(el);
            else if (r) (r as { current: HTMLInputElement | null }).current = el;
          }}
          tabIndex={-1}
          className="pointer-events-none absolute inset-0 opacity-0"
        />
      </div>

      {error && <p className="text-error-05 text-[10px]">{error}</p>}
    </div>
  );
}