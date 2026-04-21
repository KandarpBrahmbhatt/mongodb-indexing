import express from "express";
import { createUser, getUsers } from "../controller/user.controller.js";

const userRouter = express.Router();

userRouter.post("/create", createUser);
userRouter.get("/get", getUsers);

export default userRouter;