import { Marquee } from "@/components/ui/marque";
import HeroBanner from "../hero/hero-banner";

const rows = [
  { text: "LANTAI DANSA TIDAK PERNAH BOHONG.", reverse: false },
  { text: "SATU FREKUENSI SEMALAMAN.", reverse: true },
  { text: "LANTAI DANSA TIDAK PERNAH BOHONG.", reverse: false },
  { text: "SATU FREKUENSI SEMALAMAN.", reverse: true },
] as const;

export const HeroSection = () => {
  return (
    <section>
      <div className="flex h-[80svh] items-center justify-center">
        {/* container  */}
        <div className="grid h-full w-full grid-cols-1 grid-rows-1 md:rounded-4xl md:shadow-lg md:shadow-white/5">
          {/* background  */}
          <div className="relative z-10 col-start-1 row-start-1 h-full min-h-0 w-full min-w-0 overflow-hidden md:rounded-4xl">
            <div className="absolute -top-10 flex flex-col -space-y-2 md:top-6 md:left-6 md:-translate-x-1/2 md:translate-y-0 md:-rotate-40">
              {rows.map((row, i) => (
                <Marquee key={i} text={row.text} reverse={row.reverse} />
              ))}
            </div>

            <div className="absolute bottom-0 flex flex-col -space-y-2 md:right-4 md:bottom-4 md:translate-x-1/2 md:translate-y-0 md:-rotate-40">
              {rows.map((row, i) => (
                <Marquee key={i} text={row.text} reverse={row.reverse} />
              ))}
            </div>
          </div>

          {/* dark mask  */}
          <div className="z-10 col-start-1 row-start-1 h-full min-h-0 w-full min-w-0 overflow-hidden bg-background/40"></div>

          {/* foreground  */}
          <div className="z-20 col-start-1 row-start-1 flex h-full min-h-0 w-full min-w-0 items-center justify-center overflow-hidden">
            <HeroBanner />
          </div>
        </div>
      </div>
    </section>
  );
};
