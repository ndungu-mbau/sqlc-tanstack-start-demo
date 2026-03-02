import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  createPool,
  findAllUsers,
  insertUser,
  type FindAllUsersRow,
  type InsertUserRow,
} from "../lib/db";

export const getUsers = createServerFn({ method: "GET" }).handler(
  async (): Promise<FindAllUsersRow[]> => {
    const pool = createPool();
    const data = await findAllUsers(pool);
    return data;
  },
);

export const createUser = createServerFn({ method: "POST" })
  .inputValidator(z.object({ name: z.string(), email: z.email() }))
  .handler(async ({ data }): Promise<InsertUserRow> => {
    const pool = createPool();
    const res = await insertUser(pool, data);
    if (!res) {
      throw new Error("Failed to insert user");
    }
    return res;
  });
