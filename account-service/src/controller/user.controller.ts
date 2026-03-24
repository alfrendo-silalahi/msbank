import { Context } from "@hono/hono";
import pool from "../config/db.config.ts";

export async function createUser(c: Context) {
  using client = await pool.connect();
  const response = await client.queryObject<number>("select 1 as num");
  return c.json(response.rows);
}
