// app/dashboard/clients/_components/ClientForm.tsx
"use client";

import Image from "next/image";
import Button from "@/app/component/buttons";
import FormField from "../../../component/formfield";

type ClientData = {
  name: string;
  company: string;
  platform: string;
  email: string;
  phone: string;
  location: string;
  comments: string;
};

type Props = {
  mode: "add" | "edit";
  defaultValues?: Partial<ClientData>;
};

const platforms = ["Freelancer", "Upwork", "Fiverr"];

export default function ClientForm({ mode, defaultValues = {} }: Props) {
  return (
    <form className="flex max-w-[680px] flex-col gap-5 rounded-2xl bg-white p-2 shadow-drop-1">
      <div className="rounded-xl bg-black-11 px-3 py-2 text-body-sm font-medium text-black-03">
        Client Details
      </div>

      <div className="flex flex-col gap-5 px-3">
        {/* آواتار + نام */}
        <div className="flex items-end gap-4">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-black-10">
            {/* آواتار پیش‌فرض: از Figma export کن */}
            <button
              type="button"
              aria-label="Change photo"
              className="absolute right-0 bottom-0 h-5 w-5 rounded-full bg-black-11"
            />
          </div>
          <div className="flex-1">
            <FormField
              id="name"
              label="Label"
              placeholder="Enter Client Name"
              defaultValue={defaultValues.name}
            />
          </div>
        </div>

        {/* شرکت و پلتفرم */}
        <div className="grid grid-cols-2 gap-4">
          <FormField
            id="company"
            label="Label"
            placeholder="Enter Company Name"
            defaultValue={defaultValues.company}
          />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="platform" className="text-caption-3 text-black-04">
              Label
            </label>
            <select
              id="platform"
              defaultValue={defaultValues.platform ?? ""}
              className="h-11 rounded-xl border border-black-10 bg-white px-3 text-body-sm outline-none focus:border-primary-05"
            >
              <option value="" disabled>
                Select Platform
              </option>
              {platforms.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* ایمیل و تلفن */}
        <div className="grid grid-cols-2 gap-4">
          <FormField
            id="email"
            type="email"
            label="Label"
            placeholder="Enter Email Address"
            defaultValue={defaultValues.email}
          />
          <FormField
            id="phone"
            type="tel"
            label="Label"
            placeholder="Enter Contact No"
            defaultValue={defaultValues.phone}
          />
        </div>

        {/* لوکیشن */}
        <FormField
          id="location"
          label="Label"
          placeholder="Enter Location"
          defaultValue={defaultValues.location}
        />

        {/* آپلود */}
        <div className="flex flex-col gap-1.5">
          <span className="text-caption-3 text-black-04">Upload Document</span>
          <label
            htmlFor="document"
            className="flex h-24 cursor-pointer items-center justify-center gap-2 rounded-xl border border-black-10 text-body-sm"
          >
            Tap to upload document
            <input id="document" type="file" className="hidden" />
          </label>
        </div>

        {/* توضیحات */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="comments" className="text-caption-3 text-black-04">
            Additional Comments
          </label>
          <textarea
            id="comments"
            rows={3}
            defaultValue={defaultValues.comments}
            placeholder="Enter Additional Comments"
            className="resize-none rounded-xl border border-black-10 p-3 text-body-sm outline-none placeholder:text-black-08 focus:border-primary-05"
          />
        </div>
      </div>

      <div className="px-3 pb-3">
        <Button type="submit" size="large">
          {mode === "add" ? "Add Client" : "Edit Client"}
        </Button>
      </div>
    </form>
  );
}