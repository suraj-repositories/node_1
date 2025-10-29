import verifiers from '../middlewares/verifyToken.js';
import OrderController from "../controller/OrderController.js";
import express from "express";

const { authenticationVerifier, accessLevelVerifier, isAdminVerifier } = verifiers;

const router = express.Router();

router.get('/', isAdminVerifier, OrderController.get_orders);
router.get('/income', isAdminVerifier, OrderController.get_income);
router.get('/:userId', accessLevelVerifier, OrderController.get_order);
router.post('/', authenticationVerifier, OrderController.create_order);
router.put('/:id', isAdminVerifier, OrderController.update_order);
router.delete('/:id', isAdminVerifier, OrderController.delete_order);

export default router;