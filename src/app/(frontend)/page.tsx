import { GridCell, GridContainer } from "@/components/layouts/grid";
import { ContactSection } from "@/features/landing/components/sections/contact-section";
import { GallerySection } from "@/features/landing/components/sections/gallery-section";
import { HeroSection } from "@/features/landing/components/sections/hero-section";
import { ProfileSection } from "@/features/landing/components/sections/profile-section";

export default function HomePage() {
  return (
    <div className="">
      <GridContainer>
        <GridCell id="hero" offset="both">
          <HeroSection />
        </GridCell>

        <GridCell id="profile" offset="both">
          <ProfileSection />
        </GridCell>

        <GridCell id="contact">
          <ContactSection />
        </GridCell>

        <GridCell id="gallery">
          <GallerySection />
        </GridCell>
      </GridContainer>
    </div>
  );
}
