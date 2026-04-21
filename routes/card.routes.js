import express from "express";
import {
  addToCart,
  getCart,
  removeFromCart,
  updateQuantity
} from "../controller/card.controller.js";

const cardRouter = express.Router();

cardRouter.post("/add", addToCart);
cardRouter.get("/:userId", getCart);
cardRouter.delete("/remove", removeFromCart);
cardRouter.put("/update", updateQuantity);

export default cardRouter; 