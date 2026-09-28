import * as z from "zod";

/**
 * These will ONLY be validated on the server.
 */
const serverSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),

  DATABASE_URL: z.string(), // Local db (SQLITE)
  POSTGRES_URL: z.url(),

  // S3
  S3_ENDPOINT: z.url(),
  S3_BUCKET: z.string(),
  S3_PUBLIC_DEV_URL: z.string(),
  S3_ACCESS_KEY_ID: z.string(),
  S3_SECRET: z.string(),

  // EMAIL PROVIDER
  RESEND_API_KEY: z.string(),
  EMAIL_FROM_ADDRESS: z.email(),
  EMAIL_FROM_NAME: z.string(),

  // Payload specific
  PAYLOAD_SECRET: z.base64({ error: "secret must be base64" }),
});

/**
 * These must be prefixed with NEXT_PUBLIC_.
 */
const clientSchema = z.object({
  NEXT_PUBLIC_URL: z.url(),
});

/**
 * Next.js statically replaces `process.env.NEXT_PUBLIC_*` at build time.
 * If you just pass `process.env` to Zod in the browser, it will fail
 * because `process.env` is not a real object in the browser.
 */
const clientEnv = {
  NEXT_PUBLIC_URL: process.env.NEXT_PUBLIC_URL,
};

let serverEnv = {} as z.infer<typeof serverSchema>;

if (typeof window === "undefined") {
  const parsedServer = serverSchema.safeParse(process.env);

  if (!parsedServer.success) {
    console.error("❌ Invalid server environment variables:");
    // .format() gives a much cleaner error output than .flatten()
    console.error(JSON.stringify(z.treeifyError(parsedServer.error), null, 2));

    throw new Error("Invalid server environment variables");
  }

  serverEnv = parsedServer.data;
}

const parsedClient = clientSchema.safeParse(clientEnv);

if (!parsedClient.success) {
  console.error("❌ Invalid client environment variables:");
  console.error(JSON.stringify(z.treeifyError(parsedClient.error), null, 2));
  throw new Error("Invalid client environment variables");
}

/**
 * Use this exported `env` object anywhere in your app instead of process.env
 */
export const env = {
  ...serverEnv,
  ...parsedClient.data,
};

// env.NODE_ENV !== "production" &&
//   (() => {
//     console.log("Environment variables: ");
//     console.dir(env, { depth: null });
//   })();

/**
 * This gives you TypeScript autocompletion if you accidentally use
 * process.env.YOUR_VAR instead of importing the `env` object.
 */
type MergedEnv = z.infer<typeof serverSchema> & z.infer<typeof clientSchema>;

declare global {
  namespace NodeJS {
    interface ProcessEnv extends MergedEnv {}
  }
}
