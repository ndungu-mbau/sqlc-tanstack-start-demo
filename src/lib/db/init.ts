import { createServerOnlyFn } from "@tanstack/react-start";

import { config } from "dotenv";
import { Pool } from "pg";

config();

export const createPool = createServerOnlyFn(
  () =>
    new Pool({
      connectionString: process.env.DATABASE_URL,
    }),
);
