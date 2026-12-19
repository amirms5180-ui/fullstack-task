"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { projectSchema, type ProjectFormData } from "./projectShema";
import DateField from "./datafield";
import { IconClient } from "./icons";
import { ProjectName } from "./icons";
import { IconSelectDays } from "./icons";
import { IconSelectprice } from "./icons";
import Button from "@/app/component/buttons";
import FormField from "../component/formfield";
import { IconUploadDucument } from "./icons";

import { useRouter } from "next/navigation";
import { useContext, useRef } from "react";
import { ProjectsContext } from "../component/_context/projectContext";

type Props = {
  mode: "add" | "edit";
  defaultValues?: Partial<ProjectFormData>;
};

const platforms = ["Freelancer", "Upwork", "Fiverr"];

const EMPTY_VALUES: ProjectFormData = {
  name: "",
  client: "",
  startDate: "",
  dueDate: "",
  price: "",
  platform: "",
  description: "",
};

export default function ProjectForm({ mode, defaultValues = {} }: Props) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      ...EMPTY_VALUES,
      ...defaultValues,
    },
  });

  const router = useRouter();
  const context = useContext(ProjectsContext);
  const addProject = context?.addProject;

  const onSubmit = (data: ProjectFormData) => {
    addProject?.({
      id: Date.now(),
      ...data,
    });

    reset(EMPTY_VALUES);
    formRef.current?.reset();
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const title = mode === "add" ? "Add Project" : "Edit Project";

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
          <Link href="/dashboard/projects" className="text-black-07">
            Project List
          </Link>
        </p>
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit(onSubmit)}
        className="shadow-drop-1 w-full max-w-160 rounded-2xl bg-white p-2"
      >
        <div className="bg-black-11 text-black-03 rounded-xl px-3 py-2 text-xs font-medium">
          Project Details
        </div>

        <div className="flex flex-col gap-3 p-3">
          <FormField
            id="name"
            icon={<ProjectName />}
            label="Project Name"
            placeholder="Enter Project Name"
            error={errors.name?.message}
            {...register("name")}
          />

          <FormField
            id="client"
            icon={<IconClient />}
            label="Client Name"
            placeholder="Enter Client Name"
            error={errors.client?.message}
            {...register("client")}
          />

          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3">
            <DateField
              id="dueDate"
              label="Due Date"
              icon={<IconSelectDays />}
              error={errors.dueDate?.message}
              {...register("dueDate")}
            />
            <DateField
              id="dueDate"
              label="Due Date"
              icon={<IconSelectDays />}
              error={errors.dueDate?.message}
              {...register("dueDate")}
            />
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3">
            <FormField
              id="price"
              icon={<IconSelectprice />}
              type="number"
              label="Price"
              placeholder="Enter Price"
              error={errors.price?.message}
              {...register("price")}
            />
            <div className="flex flex-col gap-1">
              <label htmlFor="platform" className="text-black-04 text-sm mb-1">
                Platform
              </label>
              <select
                id="platform"
                {...register("platform")}
                className={`focus:border-primary-05 h-9 w-full min-w-0 rounded-lg border bg-white px-3 text-xs outline-none ${
                  errors.platform ? "border-error-05" : "border-black-10"
                }`}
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
              {errors.platform && (
                <p className="text-error-05 text-[10px]">
                  {errors.platform.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1 ">
            <span className="text-black-04 text-[10px]">Upload Document</span>
            <label
            
              htmlFor="document"
              className="border-black-10 flex h-29 cursor-pointer items-center justify-center rounded-lg border text-xs gap-2"
            >
              <IconUploadDucument/>
              Tap to upload document
              <input
                ref={fileInputRef}
                id="document"
                type="file"
                className="hidden"
              />
            </label>
          </div>

          <div className="flex flex-col gap- ">
            <label htmlFor="description" className="text-black-04 text-[10px]">
              Project Description
            </label>
            <textarea
              id="description"
              placeholder="Enter Description"
              {...register("description")}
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
