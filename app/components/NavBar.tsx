"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/share", label: "Share an Item" },
  { href: "/about", label: "About SIC" },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-bold text-sm md:text-base tracking-tight">
          <span className="text-indigo-400">SIC</span>{" "}
          <span className="text-slate-100 hidden sm:inline">
            — Sharing Is Caring
          </span>
        </Link>

        <nav className="flex gap-2 text-xs md:text-sm">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-1 border transition ${
                  isActive
                    ? "bg-indigo-500 border-indigo-500 text-white"
                    : "bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
