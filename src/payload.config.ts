import { postgresAdapter } from "@payloadcms/db-postgres";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { resendAdapter } from "@payloadcms/email-resend";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { env } from "@/lib/env";
import { Media } from "@/payload/collections/Media";
import { Users } from "@/payload/collections/users";
import { Header } from "@/payload/globals/header";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media],
  globals: [Header],
  editor: lexicalEditor(),
  secret: env.PAYLOAD_SECRET,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  email: resendAdapter({
    defaultFromAddress: env.EMAIL_FROM_ADDRESS,
    defaultFromName: env.EMAIL_FROM_NAME,
    apiKey: env.RESEND_API_KEY,
  }),
  db:
    env.NODE_ENV !== "production"
      ? sqliteAdapter({
          client: {
            url: env.DATABASE_URL,
          },
        })
      : postgresAdapter({
          pool: {
            connectionString: env.POSTGRES_URL,
          },
        }),
  sharp,
  plugins:
    env.NODE_ENV === "production"
      ? [
          s3Storage({
            collections: {
              media: true,
            },
            bucket: env.S3_BUCKET,
            config: {
              credentials: {
                accessKeyId: env.S3_ACCESS_KEY_ID,
                secretAccessKey: env.S3_SECRET,
              },
              region: "auto",
              endpoint: env.S3_ENDPOINT,
            },
          }),
        ]
      : [],
});
