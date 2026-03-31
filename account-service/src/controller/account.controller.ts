import { Context } from "@hono/hono";
import pool from "../config/db.config.ts";
import { hash } from "../util/crypto.util.ts";

export async function createAccount(c: Context) {
  const { userId, pin } = await c.req.json<{ userId: number; pin: string }>();

  const hashedPin = await hash(pin);

  using client = await pool.connect();
  try {
    await client.queryObject("begin");

    await client.queryObject(
      `insert into accounts (user_id, pin) values ($userId, $hashedPin)`,
      { userId, hashedPin },
    );
    await client.queryObject("commit");

    return c.json(
      {
        message: "Account created successfully.",
        data: null,
      },
      201,
    );
  } catch (error) {
    await client.queryObject("rollback");
    throw error;
  }
}
