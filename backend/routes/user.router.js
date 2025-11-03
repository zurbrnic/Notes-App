import express from "express";
import { getUsers, getSingleUser, updateUser, deleteUser } from "../controllers/user.controller.js";
import { verifyToken } from "../middleware/verifyToken.js"

const router = express.Router();

// GET all users
router.get("/", getUsers);

// GET single user
router.get("/:id", verifyToken, getSingleUser);

// UPDATE user profile
router.put("/:id", verifyToken, updateUser);

// DELETE user profile
router.delete("/:id", verifyToken, deleteUser);

export default router;