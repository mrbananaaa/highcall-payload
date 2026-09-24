import config from "@payload-config";
import { getPayload } from "payload";

export const getPayloadClient = () => {
  return getPayload({ config });
};
