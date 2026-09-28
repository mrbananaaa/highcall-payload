"use client";

import type {
  Gallery as GalleryType,
  Image as ImageType,
} from "@/payload-types";
import { useState } from "react";
import { Carousel } from "./carousel";
import { PlacePagination } from "./places-paginations";

interface GalleryProps {
  galleries: GalleryType[];
}

const getImages = (v: (number | ImageType)[] | null | undefined) =>
  v?.filter((image): image is ImageType => typeof image !== "number") ?? [];

export const GalleryComponent = ({ galleries }: GalleryProps) => {
  const [currentPlace, setCurrentPlace] = useState(0);

  const nextPlace = () =>
    setCurrentPlace((prev) => Math.min(prev + 1, galleries.length - 1));

  const prevPlace = () => setCurrentPlace((prev) => Math.max(prev - 1, 0));

  return (
    <div className="flex h-full w-full flex-col items-center space-y-14 md:space-y-0">
      <PlacePagination
        currentPlaceIndex={currentPlace}
        currentPlaceTitle={galleries[currentPlace].title}
        placesLength={galleries.length}
        handleNextPlace={nextPlace}
        handlePrevPlace={prevPlace}
      />

      <Carousel images={getImages(galleries[currentPlace].images)} />
    </div>
  );
};
