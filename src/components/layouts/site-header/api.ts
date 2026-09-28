import { getPayloadClient } from "@/lib/payload";
import { getRandomInt } from "@/lib/utils";
import type { Header as HeaderType } from "@/payload-types";

export const getHeaderData = async (): Promise<HeaderType> => {
  const time = new Date().toISOString();
  const defaultHeader: HeaderType = {
    id: getRandomInt(1, 1000),
    logo: {
      type: "text",
      text: "HIGHCALL",
      image: null,
    },
    "nav-items": [
      {
        label: "Profile",
        url: "#profile",
      },
    ],
    createdAt: time,
    updatedAt: time,
  };

  try {
    const payload = await getPayloadClient();
    const headerData = await payload.findGlobal({
      slug: "header",
    });

    return headerData;
  } catch (e) {
    return defaultHeader;
  }
};
