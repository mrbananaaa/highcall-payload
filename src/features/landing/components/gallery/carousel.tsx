"use client";

import { getRandomInt } from "@/lib/utils";
import type { Image as ImageType } from "@/payload-types";
import type { EmblaOptionsType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import WheelGestures from "embla-carousel-wheel-gestures";
import { useEffect, useState } from "react";
import { ImageWithSkeleton } from "./image-with-skeleton";

interface CarouselProps {
  images: ImageType[];
}

const IMAGES_MIN_LENGTH = 6;

/*
 * Make sure the images at least IMAGES_MIN_LENGTH long
 * */
const ensureMinimumImages = (imgs: ImageType[]) => {
  if (imgs.length >= IMAGES_MIN_LENGTH) {
    return imgs;
  }

  return Array.from(
    { length: IMAGES_MIN_LENGTH },
    (_, i) => imgs[i % imgs.length],
  );
};

const carouselOption: EmblaOptionsType = {
  loop: true,
  skipSnaps: true,
  dragFree: true,
};

export const Carousel = ({ images }: CarouselProps) => {
  const [carouselImages, setCarouselImages] = useState(
    ensureMinimumImages(images),
  );

  const [emblaRef] = useEmblaCarousel(carouselOption, [
    WheelGestures({
      wheelDraggingClass: "wheel-gesture-container",
      forceWheelAxis: "y",
    }),
  ]);

  useEffect(() => {
    if (images.length < IMAGES_MIN_LENGTH) {
      setCarouselImages(
        Array.from({ length: IMAGES_MIN_LENGTH }, (_, i) =>
          i === IMAGES_MIN_LENGTH - 1
            ? images[getRandomInt(0, images.length - 1)]
            : images[i % images.length],
        ),
      );
    }
  }, [images]);

  return (
    <div className="flex max-w-mgw items-center justify-center md:flex-1">
      <div
        ref={emblaRef}
        className="embla__viewport w-full overflow-x-hidden"
        dir="ltr"
      >
        <div className="embla__container wheel-gesture-container flex">
          {carouselImages.map(({ id, url, alt }, i) => (
            <div
              key={`${id}-${i}`}
              className="embla__slide group relative mr-5 h-70 w-50 shrink-0 overflow-hidden rounded-2xl select-none"
            >
              <ImageWithSkeleton
                src={url || ""}
                alt={alt}
                sizes="200px"
                fill
                quality={70}
                className="object-cover transition duration-500 group-hover:scale-115 group-hover:filter-none md:grayscale-85"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
