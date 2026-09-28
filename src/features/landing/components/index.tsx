import { GridCell, GridContainer } from "@/components/layouts/grid";
import { ContactSection } from "./sections/contact-section";
import { GallerySection } from "./sections/gallery-section";
import { HeroSection } from "./sections/hero-section";
import { ProfileSection } from "./sections/profile-section";

export const LandingPage = async () => {
  return (
    <GridContainer space="lg">
      <GridCell id="hero" offset="both">
        <HeroSection />
      </GridCell>

      <GridCell id="profile" offset="both">
        <ProfileSection />
      </GridCell>

      <GridCell id="contact" offset="both">
        <ContactSection />
      </GridCell>

      <GridCell id="gallery" offset="both">
        <GallerySection />
      </GridCell>
    </GridContainer>
  );
};
