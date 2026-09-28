import { GridCell, GridContainer } from "@/components/layouts/grid";
import { getPayloadClient } from "@/lib/payload";
import { headers as getHeaders } from "next/headers";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function GridPage() {
  const payload = await getPayloadClient();
  const headers = await getHeaders();

  const { user } = await payload.auth({ headers });

  if (!user) {
    notFound();
  }

  return (
    <GridContainer className="py-20">
      <GridCell span={6}>
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iste fuga
          animi magnam asperiores labore dolore earum aut eius! Sint impedit aut
          recusandae ad labore, error delectus tempore? Dolorem in maiores
          quisquam corrupti iusto sapiente iure fuga consectetur doloremque!
          Aliquid sed velit tempora, optio sapiente suscipit incidunt sint
          voluptatum ipsam perferendis assumenda omnis illum amet impedit soluta
          quibusdam asperiores inventore nisi placeat eius! Perspiciatis harum
          ipsum facere consequuntur maxime ducimus laborum? Saepe fugiat
          doloribus alias aliquam quos tenetur provident optio aspernatur
          consequuntur atque earum odio, cumque similique quia debitis harum
          aliquid quisquam? Exercitationem blanditiis tempore sint provident,
          sequi nobis facilis dolores.
        </p>
      </GridCell>

      <GridCell span={6}>
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iste fuga
          animi magnam asperiores labore dolore earum aut eius! Sint impedit aut
          recusandae ad labore, error delectus tempore? Dolorem in maiores
          quisquam corrupti iusto sapiente iure fuga consectetur doloremque!
          Aliquid sed velit tempora, optio sapiente suscipit incidunt sint
          voluptatum ipsam perferendis assumenda omnis illum amet impedit soluta
          quibusdam asperiores inventore nisi placeat eius! Perspiciatis harum
          ipsum facere consequuntur maxime ducimus laborum? Saepe fugiat
          doloribus alias aliquam quos tenetur provident optio aspernatur
          consequuntur atque earum odio, cumque similique quia debitis harum
          aliquid quisquam? Exercitationem blanditiis tempore sint provident,
          sequi nobis facilis dolores.
        </p>
      </GridCell>

      <GridCell className="">
        <h1>GRID WITH COMPONENT CONTAINER</h1>
      </GridCell>

      <GridCell className="bg-yellow-300">
        <p>Halo</p>
      </GridCell>

      <GridCell className="bg-green-300">
        <p>Halo</p>
      </GridCell>

      {Array.from({ length: 12 }, (_, i) => i + 1).map((v) => (
        <GridCell
          key={v}
          span={1}
          className="flex h-12 items-center justify-center rounded-lg bg-emerald-400"
        >
          {v}
        </GridCell>
      ))}

      <GridCell offset="both" className="h-8 bg-blue-500" />

      <GridCell offset="both" className="bg-emerald-800">
        <h1>HELLO FULL</h1>
      </GridCell>

      {/* 1. OVERFLOW TEXT CELL: Starts 2 columns in, but shifts left into the margin gutter */}
      <GridCell span={{ base: 4, sm: 8, lg: 10 }} offset="left">
        <h1 className="text-red-500">
          Headline <br /> Intro Goes <br /> Right Here
        </h1>
      </GridCell>

      {/* 2. HERO IMAGE CELL: Sits perfectly constrained inside standard columns */}
      <GridCell span={12}>
        <div className="relative mt-8 min-h-75">
          <Image
            src="https://picsum.photos/960/300"
            alt="Storefront Architecture Layout"
            fill
            className="h-full w-full object-cover"
          />
        </div>
      </GridCell>

      {/* 3. FULL BLEED OFFSET COMPONENT */}
      {/* Must span the full 12 columns so it breaks horizontally uniformly */}
      <GridCell
        span={12}
        offset="both"
        className="my-8 bg-neutral-900 py-12 text-white"
      >
        <h2 className="text-2xl font-light">Full Bleed Workspace Strip</h2>
        <p className="mt-2 text-sm text-neutral-400">
          This background block breaks all rules and spans completely from
          monitor edge to monitor edge.
        </p>
      </GridCell>

      {/* 4. Photo Breakout: Spans 8 desktop columns, bleeds completely to the left */}
      {/* Note: We deliberately do NOT add padding utility classes here */}
      <GridCell
        span={{ base: 4, sm: 4, lg: 8 }}
        offset="left"
        className="relative h-100 overflow-hidden"
      >
        <Image
          src="https://picsum.photos/1000/400"
          alt="Modern Architecture Editorial Shot"
          fill
          className="object-cover"
        />
      </GridCell>

      <GridCell
        offset="right"
        className="grid min-h-112.5 grid-cols-1 items-center bg-neutral-900 pl-4 text-white lg:grid-cols-2"
      >
        {/* Left Side: Text alignment wrapper. We add padding to keep it strictly in-grid */}
        <div className="p-8 lg:pr-12 lg:pl-0">
          <span className="text-xs font-semibold tracking-widest text-red-500 uppercase">
            Featured Space
          </span>
          <h2 className="mt-2 mb-4 text-4xl font-light">Aligned Copy Track</h2>
          <p className="text-sm text-neutral-400">
            This paragraph content lines up exactly with the core structural
            container marks, even though the container block itself stretches
            past the right window margins.
          </p>
        </div>

        {/* Right Side: Flush photo extending completely off-screen */}
        <div className="relative h-full min-h-75 w-full overflow-hidden lg:min-h-full">
          <Image
            src="https://picsum.photos/1200/300"
            alt="Interior Studio Workspace View"
            fill
            className="object-cover"
          />
        </div>
      </GridCell>
    </GridContainer>
  );
}
