import express from "express";
import authRouter from "./modules/auth/index.js";
import userRouter from "./modules/user/index.js";

export const createApp = () => {
  const app = express();

  app.use(express.json());

  app.use("/auth", authRouter);
  app.use("/user", userRouter);

  return app;
};