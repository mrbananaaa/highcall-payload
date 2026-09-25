"use client";

import { ScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  ScrollSmoother,
  ScrollToPlugin,
  ScrollTrigger,
  SplitText,
} from "gsap/all";

gsap.registerPlugin(
  useGSAP,
  ScrollTrigger,
  ScrollSmoother,
  ScrollToPlugin,
  SplitText,
);

interface AppProviderProps {
  children: React.ReactNode;
}

const AppProvider = ({ children }: AppProviderProps) => {
  return (
    <>
      <ScrollProvider>{children}</ScrollProvider>
    </>
  );
};

export default AppProvider;
