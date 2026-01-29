"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

export default function NavLink({
  name,
  href,
  className,
}: {
  name: string;
  href: string;
  className?: string;
}) {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      className={clsx(
        "px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 uppercase",
        className,
        pathname === href
          ? "bg-rich-cho text-soft-almond"
          : "text-rich-cho hover:bg-deep-cream hover:text-rich-cho"
      )}
    >
      {name}
    </Link>
  );
}
