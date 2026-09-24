import { env } from "@/lib/env";
import { GridVisualizer } from "./grid";
import { Navbar } from "./site-header";

interface BaseLayoutProps {
  children: React.ReactNode;
}

export default function BaseLayout({ children }: BaseLayoutProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-60 w-full p-4 shadow-md backdrop-blur-lg">
        <Navbar />
      </header>

      {/*  Base Wrapper automatically fills the remaining height */}
      <main
        className={`${
          // env.NODE_ENV !== "production" ? "bg-graph-grid debug-screens" : ""
          env.NODE_ENV !== "production" ? "debug-screens" : ""
        } mx-auto w-full max-w-6xl flex-1 py-6`}
      >
        {children}
      </main>

      <GridVisualizer />
    </div>
  );
}
