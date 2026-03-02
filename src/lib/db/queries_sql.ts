import { Pool as Client } from "pg";

export const findAllUsersQuery = `-- name: FindAllUsers :many
SELECT id, name, email FROM users ORDER BY name`;

export interface FindAllUsersRow {
  id: string;
  name: string;
  email: string | null;
}

export async function findAllUsers(client: Client): Promise<FindAllUsersRow[]> {
  const result = await client.query({
    text: findAllUsersQuery,
    values: [],
    rowMode: "array",
  });
  return result.rows.map((row) => {
    return {
      id: row[0],
      name: row[1],
      email: row[2],
    };
  });
}

export const findUserQuery = `-- name: FindUser :one
SELECT id, name, email FROM users WHERE id = $1`;

export interface FindUserArgs {
  id: string;
}

export interface FindUserRow {
  id: string;
  name: string;
  email: string | null;
}

export async function findUser(
  client: Client,
  args: FindUserArgs,
): Promise<FindUserRow | null> {
  const result = await client.query({
    text: findUserQuery,
    values: [args.id],
    rowMode: "array",
  });
  if (result.rows.length !== 1) {
    return null;
  }
  const row = result.rows[0];
  return {
    id: row[0],
    name: row[1],
    email: row[2],
  };
}

export const insertUserQuery = `-- name: InsertUser :one
INSERT INTO users (id, name, email)
VALUES (gen_random_uuid(), $1, $2) RETURNING id, name, email`;

export interface InsertUserArgs {
  name: string;
  email: string | null;
}

export interface InsertUserRow {
  id: string;
  name: string;
  email: string | null;
}

export async function insertUser(
  client: Client,
  args: InsertUserArgs,
): Promise<InsertUserRow | null> {
  const result = await client.query({
    text: insertUserQuery,
    values: [args.name, args.email],
    rowMode: "array",
  });
  if (result.rows.length !== 1) {
    return null;
  }
  const row = result.rows[0];
  return {
    id: row[0],
    name: row[1],
    email: row[2],
  };
}
