"use client";

import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";

interface MarqueeProps {
  text: string;
  reverse?: boolean;
  speed?: number;
}

function Marquee({ text, reverse = false, speed = 20 }: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;

    if (!container || !track) return;

    const ctx = gsap.context(() => {
      const distance = speed;
      const startX = reverse ? -distance : 0;
      const endX = reverse ? 0 : -distance;

      gsap.fromTo(
        track,
        { xPercent: startX },
        {
          xPercent: endX,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, container);

    return () => ctx.revert();
  }, [reverse, speed]);

  return (
    <div
      ref={containerRef}
      className="flex w-full overflow-hidden whitespace-nowrap select-none"
    >
      <div ref={trackRef} className="flex gap-x-5">
        {Array.from({ length: 3 }, (_, i) => (
          <MarqueeText key={i} text={text} />
        ))}
      </div>
    </div>
  );
}

function MarqueeText({ text }: { text: string }) {
  return (
    <div className="flex items-end gap-x-2">
      {text.split(" ").map((word, i) => (
        <span
          key={`${word}-${i}`}
          className={
            i % 2 === 0 ? "marque-stroke-text -mb-1" : "marque-solid-text -mb-1"
          }
        >
          {word}
        </span>
      ))}
    </div>
  );
}

export { Marquee };
