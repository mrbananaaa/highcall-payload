"use client";

import { useScrollTo } from "@/hooks/use-scroll-to";
import type { Header as HeaderType } from "@/payload-types";
import Link from "next/link";

type NavItem = Omit<HeaderType["nav-items"][number], "id">;

export const NavList = ({ items }: { items: NavItem[] }) => {
  const { scrollTo } = useScrollTo();

  return (
    <>
      {items.map(({ label, url }, i) => (
        <li key={`${label}-${url}`}>
          <Link
            onClick={() => scrollTo(`${url}`)}
            scroll={false}
            href={`${url}`}
            className="inline-block cursor-pointer tracking-tight text-primary transition-all hover:text-white"
          >
            {label}
          </Link>

          {i < items.length - 1 && (
            <span className="inline-block pl-2">{"//"}</span>
          )}
        </li>
      ))}
    </>
  );
};
