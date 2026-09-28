import { GridCell, GridContainer } from "@/components/layouts/grid";
import type { Place as PlaceType } from "@/payload-types";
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
  console.log(docs as PlaceType);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <GridContainer className="">
        <GridCell>HELLO</GridCell>
      </GridContainer>
    </div>
  );
}
