import { LandingPage } from "@/features/landing/components";

export const dynamic = "force-dynamic"

export default async function HomePage() {
  return (
    <div>
      <LandingPage />
    </div>
  );
}
