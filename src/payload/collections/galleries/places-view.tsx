import { GridCell, GridContainer } from "@/components/layouts/grid";
import type { Gallery as GalleryType } from "@/payload-types";
import type { ListViewServerProps } from "payload";

// TODO: CUSTOMIZING DASHBOARD

export default async function PlacesCardView({
  user,
  data,
}: ListViewServerProps) {
  if (!user) {
    return <div>UNAUTHENTICATED</div>;
  }

  const { docs } = data;
  console.log(docs as GalleryType);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <GridContainer className="">
        <GridCell>HELLO</GridCell>
      </GridContainer>
    </div>
  );
}
