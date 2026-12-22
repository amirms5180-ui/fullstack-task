"use client";

import Image from "next/image";
import Button from "@/app/component/buttons";
import { useRouter } from "next/navigation";
import { ClientsContext } from "@/app/component/_context/clientContext";
import { useContext, useState } from "react";
import {
  Edit,
  Trash,
  IconListActive,
  IconGridInactive,
  IconGridActive,
  IconListInactive,
  IconClientCompany,
  IconClientEmail,
  IconClientLocation,
  IconClientPhone,
  IconClientPltform,
} from "@/app/component/icons";

type View = "list" | "grid";

const platforms = ["Web", "Mobile", "Desktop"];

const columns = [
  "Client Name",
  "Company Name",
  "Email",
  "Contact NO",
  "Location",
  "Project",
  "Action",
];

export default function Clientpage() {
  const router = useRouter();
  const context = useContext(ClientsContext);
  const clients = context?.clients ?? [];

  const [view, setView] = useState<View>("grid");
  const [platform, setPlatform] = useState("");
  const [search, setSearch] = useState("");

  const filtered = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) &&
      (platform === "" || c.platform === platform),
  );

  return (
    <>
      <header className="flex items-center justify-between pr-6">
        <div className="flex items-center gap-2">
          <span className="from-primary-05 to-secondary-07 block h-2.5 w-2.5 rounded-full bg-linear-to-br" />
          <h1 className="text-xl font-semibold">Clients</h1>
        </div>

        <div className="flex gap-4">
          <div className="border-black-10 bg-black-12 shadow-drop-2 focus-within:border-primary-05 flex w-75 items-center gap-2 rounded-xl border px-3">
            <Image
              src="/fullstack-task/images/icon-search.svg"
              alt=""
              width={20}
              height={20}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Here..."
              className="placeholder:text-black-08 w-full bg-transparent outline-none"
            />
          </div>

          <div className="relative w-47">
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="border-black-10 bg-black-12 text-body-md text-black-08 shadow-drop-2 h-13.5 w-full cursor-pointer appearance-none rounded-xl border px-5 pr-12 outline-none"
            >
              <option value="">Select Platform</option>
              {platforms.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2">
              <img src="/images/icon-arrow-down.svg" alt="" />
            </div>
          </div>

          <div className="bg-black-12 border-black-10 flex items-center gap-2 rounded-xl border p-2 px-3">
            <button
              type="button"
              aria-label="List view"
              onClick={() => setView("list")}
              className={view === "list" ? "text-primary-05 cursor-pointer" : "text-black-06 cursor cursor-pointer"}
            >
              {view === "list" ? <IconListActive /> : <IconListInactive />}
            </button>

            <span className="bg-black-09 block h-4 w-px" />

            <button
              type="button"
              aria-label="Grid view"
              onClick={() => setView("grid")}
              className={view === "grid" ? "text-primary-05 cursor-pointer" : "text-black-06 cursor-pointer"}
            >
              {view === "grid" ? <IconGridActive /> : <IconGridInactive />}
            </button>
          </div>

          <Button
            className="shadow-drop-2"
            size="large"
            onClick={() => router.push("/dashboard/clients/addclient")}
          >
            Add Client
          </Button>
        </div>
      </header>

      {clients.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-8 rounded-2xl bg-white">
          <Image
            src="/fullstack-task/images/icon-client-empypage.svg"
            alt=""
            width={140}
            height={140}
          />
          <p className="text-2xl font-semibold">No Client Added yet</p>
          <p className="text-body-sm text-black-06 max-w-85 text-center">
            Your client list is currently empty. Add your first client to manage
            contact details, platforms, and associated projects in one place.
          </p>
          <Button onClick={() => router.push("/dashboard/clients/addclient")}>
            Add Client
          </Button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-1 items-center justify-center rounded-2xl bg-white">
          <p className="text-black-06">No Clients Found</p>
        </div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-3 gap-8.5">
          {filtered.map((client) => (
            <div
              key={client.id}
              className="border-primary-05 rounded-2xl border-t-[3px] bg-white p-3"
            >
              <div className="bg-black-11 border-black-10 flex justify-between rounded-2xl border p-3">
                <div>
                  <p>{client.name}</p>
                  <p>{client.company}</p>
                </div>

                <div className="flex items-start">
                  <button type="button" className="mx-0.5 rounded-sm bg-white cursor-pointer">
                    <Edit />
                  </button>
                  <button type="button" className="mx-0.5 rounded-sm bg-white cursor-pointer">
                    <Trash />
                  </button>
                </div>
              </div>

              <div className="flex gap-6 pt-4">
                <ul className="text-black-06">
                  <li className="py-0.5">Email</li>
                  <li className="py-0.5">Contact No</li>
                  <li className="py-0.5">Location</li>
                  <li className="py-0.5">Platform</li>
                  <li className="py-0.5">Projects</li>
                </ul>

                <ul>
                  <li className="py-0.5">{client.email}</li>
                  <li className="py-0.5">{client.phone}</li>
                  <li className="py-0.5">{client.location}</li>
                  <li className="py-0.5">{client.platform}</li>
                  <li className="py-0.5">01</li>
                </ul>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <ul className="bg-black-10 grid grid-cols-[1fr_1fr_2fr_1fr_1fr_1fr_auto] items-start gap-4 rounded-xl p-4">
            {columns.map((column) => (
              <li key={column} className="text-sm font-medium">
                {column}
              </li>
            ))}
          </ul>

          {filtered.map((client) => (
            <div
              key={client.id}
              className="grid w-full grid-cols-[1fr_1fr_2fr_1fr_1fr_1fr_auto] items-center gap-4 rounded-2xl bg-white p-4"
            >
              <p className="font-semibold">{client.name}</p>
              <p className="text-black-06 text-start">{client.company}</p>
              <p className="text-black-06 truncate">{client.email}</p>
              <p className="text-black-06">{client.phone}</p>
              <p className="text-black-06">{client.location}</p>
              <p className="text-black-06 justify-self-stretch">
                {client.platform}
              </p>

              <div className="flex gap-2">
                <button type="button" className="cursor-pointer">
                  <Edit />
                </button>
                <button type="button" className="cursor-pointer">
                  <Trash />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
