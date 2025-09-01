"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const Nav = () => {
  const pathname = usePathname();
  const links = [
    { href: "/dashboard", label: "Дашборд" },
    { href: "/orders", label: "Замовлення" },
    { href: "/stats", label: "Статистика" }
  ];
  return (
    <nav className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
        <div className="font-bold text-brand-700">PrintProgress</div>
        <div className="flex gap-3">
          {links.map(l => (
            <Link key={l.href} href={l.href}
              className={`px-3 py-1.5 rounded-xl hover:bg-brand-50 ${pathname.startsWith(l.href) ? "bg-brand-100" : ""}`}>
              {l.label}
            </Link>
          ))}
        </div>
        <div className="ml-auto">
          <button
            className="px-3 py-1.5 rounded-xl bg-gray-900 text-white hover:opacity-90"
            onClick={() => signOut({ callbackUrl: "/signin" })}
          >
            Вийти
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
