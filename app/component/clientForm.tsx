"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext } from "react";

import { clientSchema, type ClientFormData } from "./useForm";
import { ClientsContext } from "../component/_context/clientContext";

import Button from "../component/buttons";
import FormField from "./formfield";

import {
  IconClient,
  IconClientCompany,
  IconClientEmail,
  IconClientLocation,
  IconClientPhone,
  IconClientPltform,
} from "@/app/component/icons";
type Props = {
  mode: "add" | "edit";
  defaultValues?: Partial<ClientFormData>;
};

const platforms = ["Freelancer", "Upwork", "Fiverr"];

export default function ClientForm({ mode, defaultValues = {} }: Props) {
  const context = useContext(ClientsContext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      platform: "",
      ...defaultValues,
    },
  });

  const onSubmit = (data: ClientFormData) => {
    console.log("SUBMIT WORKS");
    console.log("CONTEXT:", context);

    if (!context) {
      console.log("CONTEXT IS NULL");
      return;
    }

    context.addClient({
      id: Date.now(),
      ...data,
    });
    reset({
      name: "",
      company: "",
      email: "",
      phone: "",
      location: "",
      platform: "",
      comments: "",
    });

    console.log("CLIENT ADDED");
  };

  const onError = () => {
    console.log("VALIDATION ERRORS:", errors);
  };

  const title = mode === "add" ? "Add Client" : "Edit Client";

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="from-primary-05 to-secondary-07 block h-2.5 w-2.5 rounded-full bg-linear-to-br" />

          <h1 className="text-lg font-semibold">{title}</h1>
        </div>

        <p className="text-xs">
          <span className="text-black-02 font-semibold">{title}</span>
          <span className="text-black-07"> / </span>

          <Link href="/dashboard/clients" className="text-black-07">
            Client List
          </Link>
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit, onError)}
        className="shadow-drop-1 w-full max-w-160 rounded-2xl bg-white p-2"
      >
        <div className="bg-black-11 text-black-03 rounded-xl px-3 py-2 text-xs font-medium">
          Client Details
        </div>

        <div className="flex flex-col gap-3 p-2">
          <div className="flex items-end gap-3">
            <div className="bg-black-10 h-12 w-12 shrink-0 rounded-full" />

            <div className="min-w-0 flex-1">
              <FormField
                id="name"
                label="Label"
                placeholder=" Enter Client Name"
                icon={<IconClient />}
                error={errors.name?.message}
                {...register("name")}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <FormField
              id="company"
              label="Label"
              placeholder="Enter Company Name"
              icon={<IconClientCompany />}
              error={errors.company?.message}
              {...register("company")}
            />

            <div className="flex flex-col gap-1">
              <label htmlFor="platform" className="text-black-04 text-[14px]">
                Label
              </label>

              <div className="relative">
                <select
                  id="platform"
                  {...register("platform")}
                  className={`focus:border-primary-05 h-10 w-full appearance-none rounded-xl border bg-white px-3 pl-9 text-xs outline-none ${
                    errors.platform ? "border-error-05" : "border-black-10"
                  }`}
                >
                  <option value="" disabled >
                    Select Platform
                  </option>

                  {platforms.map((platform) => (
                    <option key={platform}  value={platform} className=" text-primary-05"   >
                      {platform}
                    </option>
                  ))}
                </select>

                <div className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2">
                  <IconClientPltform />
                </div>
              </div>

              {errors.platform && (
                <p className="text-error-05 text-[10px]">
                  {errors.platform.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <FormField
              id="email"
              type="email"
              label="Label"
              placeholder="Enter Email Address"
              icon={<IconClientEmail />}
              error={errors.email?.message}
              {...register("email")}
            />

            <FormField
              id="phone"
              type="tel"
              label="Label"
              placeholder="Enter Contact No"
              icon={<IconClientPhone/>}
              error={errors.phone?.message}
              {...register("phone")}
            />
          </div>

          <FormField
            id="location"
            label="Label"
            placeholder="Enter Location"
            icon={<IconClientLocation />}
            error={errors.location?.message}
            {...register("location")}
          />

          <div className="flex flex-col gap-1">
            <span className="text-black-04 text-[10px]">Upload Document</span>

            <label
              htmlFor="document"
              className="border-black-10 flex h-14 cursor-pointer items-center justify-center rounded-lg border text-xs"
            >
              Tap to upload document
              <input id="document" type="file" className="hidden" />
            </label>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="comments" className="text-black-04 text-[10px]">
              Additional Comments
            </label>

            <textarea
              id="comments"
              placeholder="Enter Additional Comments"
              {...register("comments")}
              className="border-black-10 placeholder:text-black-08 focus:border-primary-05 h-16 w-full resize-none rounded-lg border p-3 text-xs outline-none"
            />
          </div>

          <div>
            <Button type="submit" size="medium">
              {title}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
