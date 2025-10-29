import verifiers from '../middlewares/verifyToken.js';
import UserController from "../controller/UserController.js";
import express from "express";
 
const { authenticationVerifier, accessLevelVerifier, isAdminVerifier } = verifiers;

const router = express.Router();

router.get('/', isAdminVerifier, UserController.get_users);
router.get('/stats', isAdminVerifier, UserController.get_stats);
router.get('/:id', isAdminVerifier, UserController.get_user);
router.put('/:id', accessLevelVerifier, UserController.update_user);
router.delete('/:id', accessLevelVerifier, UserController.delete_user);
 
export default router;