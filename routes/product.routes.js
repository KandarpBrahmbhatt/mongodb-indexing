// import express from "express";
// import {
//   createProduct,
//   getProducts,
//   searchProducts,
// } from "../controller/product.controller.js";

// const productRouter = express.Router();

// // CREATE PRODUCT
// productRouter.post("/create", createProduct);

// // GET PRODUCTS
// productRouter.get("/get", getProducts);

// // SEARCH PRODUCTS
// productRouter.get("/search", searchProducts);

// export default productRouter; 

import express from "express";
import {
  createProduct,
  searchProducts,
  getProducts
} from "../controller/product.controller.js";

const productRouter = express.Router();

productRouter.post("/create", createProduct);
productRouter.get("/get", getProducts);
productRouter.get("/search", searchProducts);

export default productRouter;