import verifiers from '../middlewares/verifyToken.js';
import CartController from "../controller/CartController.js"; 
import express from "express";
 
const { authenticationVerifier, accessLevelVerifier, isAdminVerifier } = verifiers;

const router = express.Router();

router.get('/', isAdminVerifier, CartController.get_carts); 
router.get('/:userId', accessLevelVerifier, CartController.get_cart);
router.post('/', authenticationVerifier, CartController.create_cart); 
router.put('/:id', accessLevelVerifier, CartController.update_cart);
router.delete('/:id', accessLevelVerifier, CartController.delete_cart);
 
export default router;