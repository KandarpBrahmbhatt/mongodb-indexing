// import express from "express";
// import {
//   addToCart,
//   getCart,
//   removeFromCart,
//   updateQuantity
// } from "../controller/card.controller.js";

// const cardRouter = express.Router();

// cardRouter.post("/add", addToCart);
// cardRouter.get("/:userId", getCart);
// cardRouter.delete("/remove", removeFromCart);
// cardRouter.put("/update", updateQuantity);

// export default cardRouter; 

import express from "express";
import {
  addToCart,
  getCart,
  removeFromCart,
  updateQuantity
} from "../controller/card.controller.js";

const cardRouter = express.Router();

/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: Cart management APIs
 */

/**
 * @swagger
 * /api/cart/add:
 *   post:
 *     summary: Add product to cart
 *     description: Add product to user cart or increase quantity if already exists
 *     tags:
 *       - Cart
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - productId
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 64f1abc123
 *               productId:
 *                 type: string
 *                 example: 64f2xyz456
 *               quantity:
 *                 type: number
 *                 example: 2
 *     responses:
 *       200:
 *         description: Product added to cart
 *       201:
 *         description: Cart created & product added
 *       400:
 *         description: Missing required fields
 *       500:
 *         description: Server error
 */
cardRouter.post("/add", addToCart);

/**
 * @swagger
 * /api/cart/{userId}:
 *   get:
 *     summary: Get user cart
 *     description: Fetch cart details for a specific user
 *     tags:
 *       - Cart
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         example: 64f1abc123
 *     responses:
 *       200:
 *         description: Cart fetched successfully
 *       404:
 *         description: Cart not found
 *       500:
 *         description: Server error
 */
cardRouter.get("/:userId", getCart);

/**
 * @swagger
 * /api/cart/remove:
 *   delete:
 *     summary: Remove product from cart
 *     description: Remove a product from user cart
 *     tags:
 *       - Cart
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - productId
 *             properties:
 *               userId:
 *                 type: string
 *               productId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Product removed from cart
 *       404:
 *         description: Cart not found
 *       500:
 *         description: Server error
 */
cardRouter.delete("/remove", removeFromCart);

/**
 * @swagger
 * /api/cart/update:
 *   put:
 *     summary: Update product quantity in cart
 *     description: Update quantity of a product inside cart
 *     tags:
 *       - Cart
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - productId
 *               - quantity
 *             properties:
 *               userId:
 *                 type: string
 *               productId:
 *                 type: string
 *               quantity:
 *                 type: number
 *                 example: 5
 *     responses:
 *       200:
 *         description: Quantity updated
 *       404:
 *         description: Cart or product not found
 *       500:
 *         description: Server error
 */
cardRouter.put("/update", updateQuantity);

export default cardRouter;