const slides = Array.from({ length: 6 }, (_, i) => `Slide ${i + 1}`);

export const GallerySkeleton = () => {
  return (
    <div className="flex h-full w-full flex-col items-center">
      <div className="flex items-center justify-center gap-x-5">
        <div className="h-8 w-12 animate-pulse rounded-md bg-gray-300/10"></div>

        <div className="h-8 w-40 animate-pulse rounded-md bg-gray-300/10"></div>

        <div className="h-8 w-12 animate-pulse rounded-md bg-gray-300/10"></div>
      </div>

      <div className="flex max-w-mgw flex-1 items-center justify-center">
        <div className="w-full overflow-hidden">
          <div className="flex">
            {slides.map((slide) => (
              <div
                key={slide}
                className="mr-5 h-70 w-50 shrink-0 animate-pulse rounded-2xl bg-gray-300/10 select-none"
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
