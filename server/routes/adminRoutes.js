import express from "express";
import {
  adminLogin,
  getAllFoods,
  getFoodById,
  addFood,
  updateFood,
  deleteFood,
  getAllOrders,
  updateOrderStatus,
  getAllUsers,
} from "../controllers/adminController.js";

const router = express.Router();

router.post("/login", adminLogin);

router.get("/foods", getAllFoods);
router.get("/foods/:id", getFoodById);
router.post("/foods", addFood);
router.put("/foods/:id", updateFood);
router.delete("/foods/:id", deleteFood);

router.get("/orders", getAllOrders);
router.put("/orders/:id", updateOrderStatus);
router.get("/users", getAllUsers);
export default router;