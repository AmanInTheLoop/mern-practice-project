import express from "express";
import {
  deleteItem,
  getItem,
  postItem,
  updateItem,
} from "../controller/controller.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = express.Router();

router.get("/get", auth, getItem);
router.post("/post", auth, admin, postItem);
router.put("/update/:id", auth, admin, updateItem);
router.delete("/delete/:id", auth, admin, deleteItem);

export default router;
