"use client";

import { useScrollTo } from "@/hooks/use-scroll-to";
import { env } from "@/lib/env";
import type { Header as HeaderType, Media } from "@/payload-types";
import { useLivePreview } from "@payloadcms/live-preview-react";
import Link from "next/link";
import { HeaderLogo } from "./header-logo";
import { NavList } from "./nav-list";

export const NavbarComponent = ({
  initialData,
}: {
  initialData: HeaderType;
}) => {
  const { scrollTo } = useScrollTo();

  const { data } = useLivePreview<HeaderType>({
    initialData,
    serverURL: env.NEXT_PUBLIC_URL,
  });

  // ERROR: WAYS TO SET DEFAULT VALUE
  const logo = data.logo || {
    type: "text",
    text: "HIGHCALL",
    image: { url: "", alt: "" },
  };
  const navItems = data["nav-items"];

  return (
    <nav className="mx-auto flex h-20 items-center justify-between px-4 sm:px-0 md:max-w-3xl lg:max-w-6xl">
      <Link onClick={() => scrollTo("#")} scroll={false} href="#">
        <HeaderLogo
          logoType={logo.type || "text"}
          logoText={logo.text || ""}
          logoImage={{
            url: (logo.image as Media).url || "",
            alt: (logo.image as Media).alt,
          }}
        />
      </Link>

      <ul className="text-md hidden cursor-default gap-1.5 font-sans font-bold tracking-tight text-secondary uppercase md:flex">
        {/* ERROR: BETTER WAYS TO SET DEFAULT VALUE */}
        {data["nav-items"] && data["nav-items"].length > 0 && (
          <NavList items={navItems} />
        )}
      </ul>
    </nav>
  );
};
