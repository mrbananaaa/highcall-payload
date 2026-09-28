import { getPayloadClient } from "@/lib/payload";
import { getRandomInt } from "@/lib/utils";
import type { Image as ImageType, Place as Placetype } from "@/payload-types";

export const getGalleryData = async () => {
  const time = new Date().toISOString();
  const images: ImageType[] = [
    {
      id: getRandomInt(1, 100),
      url: "",
      alt: "",
      createdAt: time,
      updatedAt: time,
    },
  ];

  const defaultData: Placetype[] = [
    {
      id: getRandomInt(1, 100),
      title: "Default Place",
      images,
      createdAt: time,
      updatedAt: time,
    },
  ];

  try {
    const payload = await getPayloadClient();
    const placesData = await payload.find({
      collection: "galleries",
      sort: "createdAt",
    });

    return placesData.docs;
  } catch (e) {
    return defaultData;
  }
};
