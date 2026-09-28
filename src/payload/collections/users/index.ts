import type { CollectionConfig } from "payload";
import { admin, checkRole, editor, user } from "./access";
import { protectRoles } from "./hooks";

export const Users: CollectionConfig = {
  slug: "users",
  auth: {
    loginWithUsername: {
      allowEmailLogin: true,
      requireEmail: true,
    },
  },
  admin: {
    useAsTitle: "username",
  },
  access: {
    admin: ({ req: { user } }) => {
      if (!user) return false;

      return checkRole(["admin", "editor"], user);
    },
    create: editor,
    read: user,
    update: user,
    delete: admin,
  },
  fields: [
    {
      name: "username",
      type: "text",
      required: true,
    },
    {
      name: "email",
      type: "email",
      required: true,
    },
    {
      name: "password",
      type: "text",
      hidden: true,
      access: {
        update: () => false,
      },
    },
    {
      name: "roles",
      type: "select",
      hasMany: true,
      saveToJWT: true,
      options: [
        { label: "Admin", value: "admin" },
        { label: "Editor", value: "editor" },
        { label: "User", value: "user" },
      ],
      access: {
        update: ({ req: { user } }) => {
          if (!user) return false;

          return checkRole(["admin"], user);
        },
      },
    },
  ],
  hooks: {
    // ERROR: ENABLE THIS ON PROD
    beforeChange: [protectRoles],
  },
};
