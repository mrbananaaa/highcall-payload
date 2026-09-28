import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { env } from "@/lib/env";
import { Documents } from "@/payload/collections/documents";
import { Galleries } from "@/payload/collections/galleries";
import { Images } from "@/payload/collections/images";
import { Media } from "@/payload/collections/Media";
import { Users } from "@/payload/collections/users";
import { Videos } from "@/payload/collections/videos";
import { dbAdapterConfig } from "@/payload/config/postgres-adapter";
import { emailAdapterConfig } from "@/payload/config/resend-adapter";
import { storageAdapterConfig } from "@/payload/config/s3-adapter";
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
  collections: [Users, Media, Images, Videos, Documents, Galleries],
  globals: [Header],
  editor: lexicalEditor(),
  secret: env.PAYLOAD_SECRET,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  email: emailAdapterConfig(),
  db: dbAdapterConfig(),
  sharp,
  plugins: [storageAdapterConfig()],
});
