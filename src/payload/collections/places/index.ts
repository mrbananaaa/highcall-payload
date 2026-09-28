import type { CollectionConfig } from "payload";
import { anyone, editor } from "../users/access";

export const Places: CollectionConfig = {
  slug: "places",
  access: {
    read: anyone,
    create: editor,
    update: editor,
    delete: editor,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title"],
    description: "Tempat manggungnya mazz 🤙",
  },
  fields: [
    {
      name: "title",
      type: "text",
      label: "Place Name",
      required: true,
      admin: {
        description: "Nama tempat manggungnya mazzz 🤙",
      },
    },
    {
      name: "images",
      type: "upload",
      label: "Photo Gallery",
      relationTo: "images",
      hasMany: true,
      admin: {
        description: "Photo photo manggungnya mazzz 🤙",
      },
    },
  ],
};
