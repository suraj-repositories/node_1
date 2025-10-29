import express from "express";
import AuthController from "../controller/AuthController.js";  

const router = express.Router();
 
router.post('/register/', AuthController.create_user);  
router.post('/login', AuthController.login_user);

export default router;