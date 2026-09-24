// INFO: split this file latter

import config from "@/payload.config";
import { headers as getHeaders } from "next/headers";
import { getPayload } from "payload";

export async function payloadAuth() {
  const headers = await getHeaders();
  const payload = await getPayload({ config });
  const { permissions, user } = await payload.auth({ headers });

  return { permissions, user };
}
