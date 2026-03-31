import { Hono } from "@hono/hono";
import userRouter from "./router/user.router.ts";
import accountRouter from "./router/account.router.ts";

const app = new Hono();

app.get("/", (c) => c.text("Hello world!"));

app.route("/api/v1/users", userRouter);
app.route("/api/v1/accounts", accountRouter);

app.onError((err, c) => {
  console.error(err);
  return c.text(err.message);
});

Deno.serve({ port: 3000 }, app.fetch);
