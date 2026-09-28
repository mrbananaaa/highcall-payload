"use client";

import { cn } from "@/lib/utils";
import type { ImageProps } from "next/image";
import Image from "next/image";
import { useEffect, useState } from "react";

export const ImageWithSkeleton = ({
  src,
  alt,
  className,
  ...props
}: ImageProps) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
  }, [src]);

  return (
    <>
      {isLoading && (
        <div className="absolute inset-0 animate-pulse bg-gray-300/10 object-cover" />
      )}

      <Image
        src={src}
        alt={alt}
        {...props}
        className={cn(className, `${isLoading ? "opacity-0" : "opacity-100"}`)}
        onLoad={() => setIsLoading(false)}
      />
    </>
  );
};
