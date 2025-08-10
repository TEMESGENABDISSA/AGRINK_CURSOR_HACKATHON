"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Home" },
  { href: "/markets", label: "Markets" },
  { href: "/search", label: "Search" },
  { href: "/chat", label: "Messages" },
  { href: "/profile", label: "Profile" },
];

export default function FooterNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 inset-x-0 z-20 border-t border-white/10 bg-[#121212]/90 backdrop-blur supports-[backdrop-filter]:bg-[#121212]/70">
      <div className="mx-auto max-w-6xl px-2 py-2 grid grid-cols-5 gap-1 text-sm">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`text-center rounded-md px-2 py-2 ${active ? "text-primary bg-white/5" : "text-white/80 hover:text-primary"}`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}


