import express from "express";
import { addToCart, getCart, removeFromCart, increaseQuantity, decreaseQuantity } from "../controllers/cartController.js";

const router = express.Router();

router.post("/add", addToCart);
router.get("/:user_id", getCart);
router.delete("/:cart_id", removeFromCart);
router.put("/increase/:cart_id", increaseQuantity);
router.put("/decrease/:cart_id", decreaseQuantity);

export default router;