import { env } from "@/lib/env";
import { Navbar } from "./site-header";

interface BaseLayoutProps {
  children: React.ReactNode;
}

export default function BaseLayout({ children }: BaseLayoutProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <header className="fixed top-0 z-60 w-full shadow-md backdrop-blur-lg">
        <Navbar />
      </header>

      {/*  Base Wrapper automatically fills the remaining height */}
      <div id="smooth-wrapper" className="pt-20">
        <div id="smooth-content">
          <main
            className={`${
              // env.NODE_ENV !== "production" ? "bg-graph-grid debug-screens" : ""
              env.NODE_ENV !== "production" ? "debug-screens" : ""
            } mx-auto w-full max-w-6xl flex-1 pt-2 pb-25`}
          >
            {children}
          </main>
        </div>
      </div>

      {/* <GridVisualizer /> */}
    </div>
  );
}
