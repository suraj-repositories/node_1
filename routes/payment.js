import verifiers from '../middlewares/verifyToken.js';
import PaymentController from "../controller/PaymentController.js";
import express from "express";

const { authenticationVerifier, accessLevelVerifier, isAdminVerifier } = verifiers;

const router = express.Router();

router.post('/', accessLevelVerifier, PaymentController.create_payment); 
router.get('/success', PaymentController.success);
router.get('/session-status', PaymentController.session_status);
router.get('/cancel', PaymentController.cancel);
router.get('/checkout', PaymentController.checkout);

export default router;