import { env } from "@/lib/env";
import { GridCell } from "./grid-cell";

interface GridVisualizerProps extends React.ComponentProps<"div"> {
  // children?: React.ReactNode;
}

export const GridVisualizer = ({
  // children,
  ref,
  ...props
}: GridVisualizerProps) => {
  if (env.NODE_ENV === "production") return null;

  return (
    <div
      {...props}
      className="pointer-events-none fixed inset-0 z-50 h-full w-full overflow-hidden"
      ref={ref}
    >
      {/* 
        This structural layer mirrors the exact responsive layout boundaries 
        and padding profiles of your core <GridContainer /> 
      */}
      <div className="mx-auto h-full w-full max-w-mgw px-4 md:px-8">
        {/* 
          Instead of guessing track math via gradients, we let the actual browser 
          CSS Grid build the 12 guide rails. This eliminates all rounding errors.
        */}
        <div className="w-ful grid h-full grid-cols-4 gap-6 sm:grid-cols-8 lg:grid-cols-12">
          {Array.from({ length: 12 }).map((_, index) => (
            <GridCell
              key={index}
              span={1}
              className={`${index >= 4 ? "hidden sm:block" : ""} ${index >= 8 ? "sm:hidden lg:block" : ""} h-full min-h-screen border-x border-red-500/10 bg-red-500/8`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

{
  /* className="flex aspect-square items-center justify-center rounded-xl bg-amber-500 text-lg font-bold text-neutral-800 shadow-sm select-none" */
}
