// import express from "express";
// import { createUser, getUsers } from "../controller/user.controller.js";

// const userRouter = express.Router();

// userRouter.post("/create", createUser);
// userRouter.get("/get", getUsers);

// export default userRouter;

// add swagger comments

import express from "express";
import { createUser, getUsers } from "../controller/user.controller.js";

const userRouter = express.Router();

/**
 * @swagger
 * tags:
 *   name: User
 *   description: User management APIs
 */

/**
 * @swagger
 * /api/user/create:
 *   post:
 *     summary: Create a new user
 *     description: Creates a user if email does not already exist
 *     tags:
 *       - User
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 example: test@gmail.com
 *               name:
 *                 type: string
 *                 example: John Doe
 *     responses:
 *       200:
 *         description: User created successfully
 *       400:
 *         description: User already exists
 *       500:
 *         description: Server error
 */
userRouter.post("/create", createUser);

/**
 * @swagger
 * /api/user/get:
 *   get:
 *     summary: Get all users
 *     description: Fetch all users sorted by latest createdAt
 *     tags:
 *       - User
 *     responses:
 *       200:
 *         description: List of users
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *       500:
 *         description: Server error
 */
userRouter.get("/get", getUsers);

export default userRouter;