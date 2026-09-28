import { env } from "@/lib/env";
import { postgresAdapter } from "@payloadcms/db-postgres";
import path from "path";
import { fileURLToPath } from "url";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export const dbAdapterConfig = () =>
  postgresAdapter({
    pool: {
      connectionString: env.POSTGRES_URL,
      ssl: {
        rejectUnauthorized: true,
      },
    },
    migrationDir: path.resolve(dirname, "../migrations"),
  });
