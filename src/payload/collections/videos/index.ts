import { env } from "@/lib/env";
import type { CollectionConfig } from "payload";

export const Videos: CollectionConfig = {
  slug: "videos",
  admin: {
    group: "Media",
  },
  upload: {
    mimeTypes: ["video/mp4", "video/webm"],
    disableLocalStorage: env.NODE_ENV === "production",
  },
  fields: [
    {
      name: "duration",
      type: "number",
      admin: {
        description: "Duration in seconds",
      },
    },
    {
      name: "posterImage",
      type: "upload",
      relationTo: "images",
      admin: {
        description: "Thumbnail to show before the video plays",
      },
    },
  ],
};
