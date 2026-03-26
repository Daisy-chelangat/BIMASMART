import express from "express";
import { registerUser , loginUser } from "../controllers/authController.js";

const router = express.Router();

router.post("/register" , registerUser);
router.post("/login" , loginUser);

router.get("/check", (req, res) => {
    res.send("Auth route works");
  });
  

export default router;

