import { GridCell, GridContainer } from "@/components/layouts/grid";
import { ContactSection } from "@/features/landing/components/contact-section";
import { GallerySection } from "@/features/landing/components/gallery-section";
import { HeroSection } from "@/features/landing/components/hero-section";
import { ProfileSection } from "@/features/landing/components/profile-section";

export default function HomePage() {
  return (
    <div className="min-h-225">
      <GridContainer>
        <GridCell>
          <HeroSection />
        </GridCell>

        <GridCell>
          <ProfileSection />
        </GridCell>

        <GridCell>
          <ContactSection />
        </GridCell>

        <GridCell>
          <GallerySection />
        </GridCell>
      </GridContainer>
    </div>
  );
}
