"use client";
import Image from "next/image";
import { useState } from "react";
import { Icontask } from "@/app/component/icons";
import { Icongrid} from "@/app/component/icons";

const platforms = ["Web", "Mobile", "Desktop"];
export default function Client() {
  const [value, setValue] = useState("");
  return (
    <header className="flex justify-between">
      <div className="flex items-center gap-2">
        <span className="from-primary-05 to-secondary-07 block h-[10px] w-[10px] rounded-full bg-gradient-to-br" />
        <h1 className="text-xl font-semibold"> Clients</h1>
      </div>

      <div className="flex gap-4">
        <div className="border-black-10 bg-black-12 shadow-drop-2 focus-within:border-primary-05 flex w-[302px] items-center gap-2 rounded-xl border px-3">
          <Image src="/images/icon-search.svg" alt="" width={20} height={20} />
          <input
            type="text"
            placeholder="Search Here..."
            className="placeholder:text-black-08 bg-transparent outline-none"
          />
        </div>
        <div className="relative w-47">
          <select
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="border-black-10 bg-black-12 text-body-md text-black-08 shadow-drop-2 h-12 w-full cursor-pointer appearance-none rounded-xl border px-5 pr-12 outline-none"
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

          <div className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2">
            <img src="/images/icon-arrow-down.svg" alt="" />
          </div>
        </div>
        <div className="flex items-center bg-black-12 border rounded-xl border-black-10
        gap-2 p-2">
            <Icontask/>
            <span className="block h-4 w-px bg-black-09" />
            <Icongrid/>
        </div>
      </div>
    </header>
  );
}
