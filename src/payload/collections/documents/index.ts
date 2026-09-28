import { env } from "@/lib/env";
import type { CollectionConfig } from "payload";

export const Documents: CollectionConfig = {
  slug: "documents",
  admin: {
    group: "Media",
  },
  upload: {
    mimeTypes: [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
    ],
    disableLocalStorage: env.NODE_ENV === "production",
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true, // e.g., "Q3 Financial Report"
    },
    {
      name: "category",
      type: "select",
      options: ["Whitepaper", "Invoice", "Manual", "Other"],
      defaultValue: "Other",
    },
  ],
};
