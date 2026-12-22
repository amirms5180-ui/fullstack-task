"use client";

import { usePathname } from "next/navigation";
import { menuItems } from "./sidebar";
import Image from "next/image";

export default function Header() {
  const pathname = usePathname();
  const title =
    menuItems.find((item) => item.href === pathname)?.label ?? "Dashboard";

  return (
    <header className="flex h-20 items-center justify-between bg-white px-6 py-4">
      <h1 className="text-2xl font-bold">{title}</h1>
      <div className="flex">
        <button className="cursor-pointer">
        <Image
          src="/fullstack-task/images/icon-Notification.svg"
          alt=""
          width={40}
          height={40}
        />
        </button>
        <Image
          src="/fullstack-task/images/header-Profile.png"
          alt=""
          width={80}
          height={80}
        />
      </div>
    </header>
  );
}
