import { env } from "@/lib/env";
import { resendAdapter } from "@payloadcms/email-resend";

export const emailAdapterConfig = () =>
  resendAdapter({
    defaultFromAddress: env.EMAIL_FROM_ADDRESS,
    defaultFromName: env.EMAIL_FROM_NAME,
    apiKey: env.RESEND_API_KEY,
  });
