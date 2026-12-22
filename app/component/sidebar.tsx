"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconDashbord,
  IconProject,
  IconClient,
  IconLead,
  IconInbox,
  IconAnalytics,
  IconSetting,
} from "./icons";

export const menuItems = [
  { href: "/dashboard", label: "Dashboard", Icon: IconDashbord },
  {
    href: "/dashboard/projects",
    label: "Project Management",
    Icon: IconProject,
  },
  { href: "/dashboard/clients", label: "Client Management", Icon: IconClient },
  { href: "/dashboard/leads", label: "Lead Management", Icon: IconLead },
  { href: "/dashboard/inbox", label: "Inbox", Icon: IconInbox },
  { href: "/dashboard/analytics", label: "Analytics", Icon: IconAnalytics },
  { href: "/dashboard/settings", label: "Settings", Icon: IconSetting },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="bg-white p-5">
      <div className="flex items-center gap-2">
        <Image
          className="block"
          src="/fullstack-task/images/Logo.svg"
          alt="logo"
          width={44}
          height={44}
        />
        <p className="text-2xl leading-none font-bold">Planix</p>
      </div>

      <nav className="mt-6 flex flex-col gap-1">
        {menuItems.map(({ href, label, Icon }) => {
          const isActive =
            href === "/dashboard"
              ? pathname === href
              : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              className={`relative flex items-center gap-3 rounded-xl p-3 transition ${
                isActive
                  ? "bg-primary-12 text-primary-05 border font-bold whitespace-nowrap"
                  : "text-black-08 hover:bg-primary-12 hover:text-primary-05 font-medium"
              }`}
            >
              {isActive && (
                <span className="bg-primary-05 absolute top-1/2 left-0 h-6 w-0.5 -translate-y-1/2 rounded-r-full" />
              )}
              <Icon />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
