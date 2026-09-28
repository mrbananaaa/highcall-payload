import { getPayloadClient } from "@/lib/payload";

export const getPlaces = async () => {
  try {
    const payload = await getPayloadClient();
    const placesData = await payload.find({
      collection: "places",
      depth: 1,
    });

    return placesData;
  } catch (e) {
    console.log("Failed to get places collection");
    return null;
  }
};
