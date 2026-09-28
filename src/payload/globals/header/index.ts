import { env } from "@/lib/env";
import { anyone, editor } from "@/payload/collections/users/access";
import type { GlobalConfig } from "payload";

export const Header: GlobalConfig = {
  slug: "header",
  access: {
    read: anyone,
    update: editor,
  },
  fields: [
    {
      name: "logo",
      type: "group",
      label: "Header Logo",
      fields: [
        {
          name: "type",
          label: "Logo Type",
          type: "select",
          required: true,
          options: [
            { label: "Text Logo", value: "text" },
            { label: "Image Logo", value: "image" },
          ],
          defaultValue: "text",
        },
        {
          name: "text",
          type: "text",
          label: "Logo Text",
          required: true,
          admin: {
            condition: (_, siblingData) => siblingData?.type === "text",
          },
        },
        {
          name: "image",
          type: "upload",
          relationTo: "images", // Points to your media collection
          label: "Logo Image",
          required: true,
          admin: {
            condition: (_, siblingData) => siblingData?.type === "image",
          },
        },
      ],
    },
    {
      name: "nav-items",
      label: "Navigation Items",
      labels: {
        plural: "Navigation Items",
        singular: "Navigation Item",
      },
      type: "array",
      required: true,
      fields: [
        {
          name: "label",
          type: "text",
          defaultValue: "",
          required: true,
        },
        {
          name: "url",
          type: "text",
          defaultValue: "",
          required: true,
        },
      ],
    },
  ],
  hooks: {},
  admin: {
    livePreview: {
      url: `${env.NEXT_PUBLIC_URL}/`,
    },
  },
};
