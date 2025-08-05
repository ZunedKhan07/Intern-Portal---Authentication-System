import express from "express";
import { registerUser, loginUser, getUser } from "../controllers/authController.js";
import auth from "../middleware/authMiddleware.js";
import { body } from "express-validator";

const router = express.Router();

router.post(
  "/register",
  [body("name").notEmpty(), body("email").isEmail(), body("password").isLength({ min: 6 })],
  registerUser
);

router.post(
  "/login",
  [body("email").isEmail(), body("password").exists()],
  loginUser
);

router.get("/me", auth, getUser);

export default router;
