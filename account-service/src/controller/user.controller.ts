import { Context } from "@hono/hono";
import pool from "../config/db.config.ts";

export async function createUser(c: Context) {
  const { name, email } = await c.req.json<{ name: string; email: string }>();

  using client = await pool.connect();
  try {
    await client.queryObject("begin");
    await client.queryObject(
      `insert into users (name, email) values ($name, $email)`,
      { name, email },
    );

    await client.queryObject("commit");

    return c.json(
      {
        message: "User created successfully.",
        data: null,
      },
      201,
    );
  } catch (error) {
    await client.queryObject("rollback");
    throw error;
  }
}
