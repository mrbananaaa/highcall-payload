import { getPayloadClient } from "@/lib/payload";
import { getRandomInt } from "@/lib/utils";
import type {
  Gallery as GalleryType,
  Image as ImageType,
} from "@/payload-types";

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

  const defaultData: GalleryType[] = [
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
    const galleryData = await payload.find({
      collection: "galleries",
      sort: "createdAt",
    });

    return galleryData.docs;
  } catch (e) {
    return defaultData;
  }
};
