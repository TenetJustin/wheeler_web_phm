"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { label: "首页", href: "/" },
  { label: "作品", href: "/#projects" },
  { label: "观测记录", href: "/#logs" },
  { label: "关于我", href: "/tau-ceti-e" },
  { label: "联系", href: "mailto:hello@wheeler-universe.dev" },
];

export function Navigation({ accent = "gold" }: { accent?: "gold" | "red" }) {
  const pathname = usePathname();
  return (
    <header className={`nav nav--${accent}`}>
      <Link className="brand" href="/" aria-label="Orbital Archive 首页">
        <span className="brand-orbit" aria-hidden="true"><i /></span>
        <span>观测站<span className="brand-en">ORBITAL</span></span>
      </Link>
      <nav aria-label="主导航">
        {items.map((item) => (
          <Link key={item.label} href={item.href} className={pathname === item.href ? "active" : ""}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
