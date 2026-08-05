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
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

router.post("/login", adminLogin);

router.get("/foods", adminAuth, getAllFoods);
router.get("/foods/:id", adminAuth, getFoodById);
router.post("/foods", adminAuth, addFood);
router.put("/foods/:id", adminAuth, updateFood);
router.delete("/foods/:id", adminAuth, deleteFood);

router.get("/orders", adminAuth, getAllOrders);
router.put("/orders/:id", adminAuth, updateOrderStatus);
router.get("/users", adminAuth, getAllUsers);
export default router;