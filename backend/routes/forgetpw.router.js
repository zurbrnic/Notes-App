import express from "express";
import { forgetPassword, resetPassword, validateToken } from "../controllers/forgetpw.controller.js";
import { verifyToken} from "../middleware/verifyToken.js"

const router = express.Router();

// POST forget password
router.post("/forgetpassword", forgetPassword);

// POST reset password
router.post("/resetpassword/:token", resetPassword);

// GET validate token
router.get("/validatetoken/:token", validateToken);


export default router;