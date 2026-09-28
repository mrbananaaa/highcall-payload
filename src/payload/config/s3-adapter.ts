import { env } from "@/lib/env";
import { s3Storage } from "@payloadcms/storage-s3";

// TODO: CHANGE THE PUBLIC DEV TO CUSTOM DOMAIN
const STORAGE_URL =
  env.NODE_ENV === "production" ? env.S3_PUBLIC_DEV_URL : env.S3_PUBLIC_DEV_URL;

const s3StorageKey = ({
  prefix,
  filename,
}: {
  prefix?: string;
  filename: string;
}) =>
  prefix
    ? `${STORAGE_URL}/${env.S3_BUCKET}/${prefix}/${filename}`
    : `${STORAGE_URL}/${env.S3_BUCKET}/${filename}`;

export const storageAdapterConfig = () =>
  s3Storage({
    collections: {
      media: true,
      images: {
        prefix: "images",
        disablePayloadAccessControl: true,
        generateFileURL: ({ filename, prefix }) => {
          return s3StorageKey({ prefix, filename });
        },
      },
      videos: {
        prefix: "videos",
        disablePayloadAccessControl: true,
        generateFileURL: ({ filename, prefix }) => {
          return s3StorageKey({ prefix, filename });
        },
      },
      documents: {
        prefix: "docs",
        disablePayloadAccessControl: true,
        generateFileURL: ({ filename, prefix }) => {
          return s3StorageKey({ prefix, filename });
        },
      },
    },
    bucket: env.S3_BUCKET,
    config: {
      credentials: {
        accessKeyId: env.S3_ACCESS_KEY_ID,
        secretAccessKey: env.S3_SECRET,
      },
      region: "auto",
      endpoint: env.S3_ENDPOINT,
      forcePathStyle: true,
    },
  });
