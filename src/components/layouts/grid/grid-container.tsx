import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const containerVariants = cva("", {
  variants: {
    space: {
      none: "gap-0",
      sm: "gap-4",
      md: "gap-6",
      lg: "gap-8",
    },
  },
  defaultVariants: {
    space: "md",
  },
});

interface GridContainerProps
  extends React.ComponentProps<"div">, VariantProps<typeof containerVariants> {
  children: React.ReactNode;
}

export const GridContainer = ({
  children,
  ref,
  className,
  space,
  ...props
}: GridContainerProps) => {
  return (
    <div
      {...props}
      className={cn("mx-auto h-full w-full max-w-mgw px-4 md:px-8", className)}
      ref={ref}
    >
      <div
        className={cn(
          "w-ful grid h-full grid-cols-4 gap-6 sm:grid-cols-8 lg:grid-cols-12",
          containerVariants({ space }),
        )}
      >
        {children}
      </div>
    </div>
  );
};
