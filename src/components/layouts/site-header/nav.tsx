"use client";

import { useScrollTo } from "@/hooks/use-scroll-to";
import { env } from "@/lib/env";
import type { Header as HeaderType, Media } from "@/payload-types";
import { useLivePreview } from "@payloadcms/live-preview-react";
import Link from "next/link";
import { GridCell, GridContainer } from "../grid";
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

  return (
    <GridContainer>
      <GridCell offset="both">
        <nav className="mx-auto flex items-center justify-center px-4 sm:px-0 md:justify-between">
          <Link onClick={() => scrollTo("#")} scroll={false} href="#">
            <HeaderLogo
              logoType={data.logo.type || "text"}
              logoText={data.logo.text || ""}
              logoImage={{
                url: (data.logo.image as Media).url || "",
                alt: (data.logo.image as Media).alt || "",
              }}
            />
          </Link>

          <ul className="text-md hidden cursor-default gap-1.5 font-sans font-bold tracking-tight text-secondary uppercase md:flex">
            <NavList items={data["nav-items"]} />
          </ul>
        </nav>
      </GridCell>
    </GridContainer>
  );
};

// <nav className="mx-auto flex h-20 max-w-xl items-center justify-between px-4 sm:px-0 md:max-w-3xl lg:max-w-6xl">
