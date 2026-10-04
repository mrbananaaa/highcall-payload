import { waitmebro } from "@/lib/utils";
import { Suspense } from "react";
import { getGalleryData } from "../../api";
import { GalleryComponent } from "./gallery-component";
import { GallerySkeleton } from "./gallery-skeleton";

import type {
  Image as ImageType,
} from "@/payload-types";

const getImages = (v: (number | ImageType)[] | null | undefined) =>
  v?.filter((image): image is ImageType => typeof image !== "number") ?? [];


export const GalleryData = async () => {
  const galleryData = await getGalleryData();

  const filterEmptyImages = galleryData.filter((v) => getImages(v.images).length > 0)

  await waitmebro(1000);

  return <GalleryComponent galleries={filterEmptyImages} />;
};

export const Gallery = () => {
  return (
    <Suspense fallback={<GallerySkeleton />}>
      <GalleryData />
    </Suspense>
  );
};
