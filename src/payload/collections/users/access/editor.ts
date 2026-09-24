import type { Access } from "payload";
import { checkRole } from "./check-role";

export const editor: Access = ({ req: { user } }) => {
  if (!user) return false;

  return checkRole(["admin", "editor"], user);
};
