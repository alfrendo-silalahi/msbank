import { Hono } from "@hono/hono";
import * as userController from "../controller/user.controller.ts";

const userRouter = new Hono();

userRouter.post("/", userController.createUser);

export default userRouter;
