"use client";

import { usePathname } from "next/navigation";
import { menuItems } from "../component/sidebar";   
import Image from "next/image";
export default function Header() {
  const pathname = usePathname();
  const title = menuItems.find((item) => item.href === pathname)?.label ?? "Dashboard";

  return (
    <header className="flex items-center justify-between bg-white px-6 py-4 h-[80px]">
      <h1 className="text-2xl font-bold">{title}</h1>
      <div className="flex ">
        <Image
         src= "/images/icon-Notification.svg"
         alt="dd"
         width={40}
         height={40}
         />
        <Image
         src= "/images/header-Profile.png"
         alt="dd"
         width={80}
         height={80}
         />
      </div>
    </header>
  );
}