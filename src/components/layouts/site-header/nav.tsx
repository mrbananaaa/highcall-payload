"use client";

import { env } from "@/lib/env";
import type { Header as HeaderType, Media } from "@/payload-types";
import { useLivePreview } from "@payloadcms/live-preview-react";
import { HeaderLogo } from "./header-logo";
import { NavList } from "./nav-list";

export const NavbarComponent = ({
  initialData,
}: {
  initialData: HeaderType;
}) => {
  const { data } = useLivePreview<HeaderType>({
    initialData,
    serverURL: env.NEXT_PUBLIC_URL,
  });

  const logo = data.logo;
  const navItems = data["nav-items"];

  return (
    <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between">
      <div>
        <HeaderLogo
          logoType={logo.type || "text"}
          logoText={logo.text || ""}
          logoImage={{
            url: (logo.image as Media).url || "",
            alt: (logo.image as Media).alt,
          }}
        />
      </div>

      <ul className="text-md hidden cursor-default gap-1.5 font-sans font-bold tracking-tight text-secondary uppercase md:flex">
        {!!data["nav-items"].length && <NavList items={navItems} />}
      </ul>
    </nav>
  );
};
