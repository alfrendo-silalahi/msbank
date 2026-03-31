import { Hono } from "@hono/hono";
import * as accountController from "../controller/account.controller.ts";

const accountRouter = new Hono();

accountRouter.post("/", accountController.createAccount);

export default accountRouter;
