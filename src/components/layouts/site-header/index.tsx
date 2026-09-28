import { Suspense } from "react";
import { getHeaderData } from "./api";
import { NavbarComponent } from "./nav";
import { NavbarSkeleton } from "./nav-skeleton";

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
