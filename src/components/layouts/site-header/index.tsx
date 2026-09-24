import { getPayloadClient } from "@/lib/payload";
import { Suspense } from "react";
import { NavbarComponent } from "./nav";
import { NavbarSkeleton } from "./navbar-skeleton";

// TODO: WRITE A NEXT_CACHE_KEY CONSTANTS
// const getCachedHeader = async () => {
//   "use cache";
//   cacheTag("header");
//   cacheLife("max");
//
//   const payload = await getPayloadClient();
//   return await payload.findGlobal({
//     slug: "header",
//   });
// };

export const NavbarData = async () => {
  const payload = await getPayloadClient();
  const headerData = await payload.findGlobal({
    slug: "header",
  });

  return <NavbarComponent initialData={headerData} />;
};

export const Navbar = () => {
  return (
    <Suspense fallback={<NavbarSkeleton />}>
      <NavbarData />
    </Suspense>
  );
};
