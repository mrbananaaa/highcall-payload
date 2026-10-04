"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PlacePaginationProps {
  currentPlaceIndex: number;
  currentPlaceTitle: string;
  placesLength: number;
  handleNextPlace: () => void;
  handlePrevPlace: () => void;
}

export const PlacePagination = ({
  currentPlaceIndex,
  currentPlaceTitle,
  placesLength,
  handleNextPlace,
  handlePrevPlace,
}: PlacePaginationProps) => {
  return (
    <div className="flex items-center justify-center gap-x-5">
      <button
        disabled={currentPlaceIndex === 0}
        onClick={() => handlePrevPlace()}
        className="cursor-pointer rounded-md bg-gray-100/10 p-2 text-primary transition-colors duration-300 hover:bg-gray-100/30 hover:text-primary-container disabled:text-on-surface"
      >
        <ChevronLeft />
      </button>

      <div className="pt-0.5 text-center font-display text-xl leading-[125%] font-bold tracking-wider">
        {currentPlaceTitle}
      </div>

      <button
        disabled={currentPlaceIndex === placesLength - 1}
        onClick={() => handleNextPlace()}
        className="cursor-pointer rounded-md bg-gray-100/10 p-2 text-primary transition-colors duration-300 hover:bg-gray-100/30 hover:text-primary-container disabled:text-on-surface"
      >
        <ChevronRight />
      </button>
    </div>
  );
};
