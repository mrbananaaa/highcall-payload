import { waitmebro } from "@/lib/utils";
import { Suspense } from "react";
import { getGalleryData } from "../../api";
import { GalleryComponent } from "./gallery-component";
import { GallerySkeleton } from "./gallery-skeleton";

export const GalleryData = async () => {
  const placesData = await getGalleryData();
  await waitmebro(1000);

  return <GalleryComponent places={placesData} />;
};

export const Gallery = () => {
  return (
    <Suspense fallback={<GallerySkeleton />}>
      <GalleryData />
    </Suspense>
  );
};
