import { getPayloadClient } from "@/lib/payload";
import type { Header as HeaderType } from "@/payload-types";
import { Suspense } from "react";
import { NavbarComponent } from "./nav";
import { NavbarSkeleton } from "./nav-skeleton";

const getHeaderData = async () => {
  try {
    const payload = await getPayloadClient();
    const headerData = await payload.findGlobal({
      slug: "header",
    });

    return headerData;
  } catch (e) {
    return {} as HeaderType;
  }
};

export const NavbarData = async () => {
  const headerData = await getHeaderData();

  return <NavbarComponent initialData={headerData} />;
};

export const Navbar = () => {
  return (
    <Suspense fallback={<NavbarSkeleton />}>
      <NavbarData />
    </Suspense>
  );
};
