// import express from "express";
// import {
//   createProduct,
//   searchProducts,
//   getProducts
// } from "../controller/product.controller.js";

// const productRouter = express.Router();

// productRouter.post("/create", createProduct);
// productRouter.get("/get", getProducts);
// productRouter.get("/search", searchProducts);

// export default productRouter;

import express from "express";
import {
  createProduct,
  searchProducts,
  getProducts
} from "../controller/product.controller.js";

const productRouter = express.Router();

/**
 * @swagger
 * tags:
 *   name: Product
 *   description: Product management APIs
 */

/**
 * @swagger
 * /api/product/create:
 *   post:
 *     summary: Create a new product
 *     description: Add a new product to the database
 *     tags:
 *       - Product
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *               - category
 *             properties:
 *               name:
 *                 type: string
 *                 example: iPhone 15
 *               price:
 *                 type: number
 *                 example: 80000
 *               category:
 *                 type: string
 *                 example: mobile
 *     responses:
 *       201:
 *         description: Product created successfully
 *       400:
 *         description: Missing required fields
 *       500:
 *         description: Server error
 */
productRouter.post("/create", createProduct);

/**
 * @swagger
 * /api/product/get:
 *   get:
 *     summary: Get all products
 *     description: Get products with filtering, sorting, and pagination
 *     tags:
 *       - Product
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category
 *       - in: query
 *         name: minPrice
 *         schema:
 *           type: number
 *       - in: query
 *         name: maxPrice
 *         schema:
 *           type: number
 *       - in: query
 *         name: page
 *         schema:
 *           type: number
 *           example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: number
 *           example: 10
 *     responses:
 *       200:
 *         description: List of products
 *       500:
 *         description: Server error
 */
productRouter.get("/get", getProducts);

/**
 * @swagger
 * /api/product/search:
 *   get:
 *     summary: Search products
 *     description: Full-text search on products
 *     tags:
 *       - Product
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *         example: iphone
 *     responses:
 *       200:
 *         description: Search results
 *       500:
 *         description: Server error
 */
productRouter.get("/search", searchProducts);

export default productRouter;