import { Hono } from "@hono/hono";
import userRouter from "./router/user.router.ts";

const app = new Hono();

app.get("/", (c) => c.text("Hello world!"));

app.route("/api/v1/users", userRouter);

Deno.serve({ port: 3000 }, app.fetch);
