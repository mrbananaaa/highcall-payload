import { env } from "@/lib/env";
import type { CollectionConfig } from "payload";
import { anyone } from "../users/access";

export const Images: CollectionConfig = {
  slug: "images",
  access: {
    read: anyone,
  },
  admin: {
    group: "Media",
  },
  upload: {
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/svg+xml"],
    imageSizes: [
      {
        name: "photocard",
        width: 400,
        height: 560,
        position: "centre",
        withoutEnlargement: true,
      },
    ],
    disableLocalStorage: env.NODE_ENV === "production",
  },
  fields: [
    {
      name: "alt",
      label: "Alternate Text",
      type: "text",
      required: true,
      admin: {
        description:
          "Nama gambarnya biar muncul di pencarian google (Wajib di isi)",
        placeholder:
          "contoh: logo dj highcall / dj highcall manggung di Play House",
      },
    },
    {
      name: "caption",
      type: "textarea",
    },
  ],
};
