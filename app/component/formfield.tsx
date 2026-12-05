// app/dashboard/clients/_components/FormField.tsx
import type { ComponentProps, ReactNode } from "react";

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
  className = "",
  ...props
}: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-caption-3 text-black-04">
        {label}
      </label>

      <div
        className={`flex h-11 items-center gap-2 rounded-xl border bg-white px-3 text-black-07 focus-within:border-primary-05 ${
          error ? "border-error-05" : "border-black-10"
        }`}
      >
        {icon}
        <input
          id={id}
          className={`w-full bg-transparent text-body-sm text-black-02 outline-none placeholder:text-black-08 ${className}`}
          {...props}
        />
      </div>

      {error && <p className="text-caption-3 text-error-05">{error}</p>}
    </div>
  );
}