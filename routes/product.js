import verifiers from '../middlewares/verifyToken.js';
import ProductController from "../controller/ProductController.js";
import { upload } from '../middlewares/upload.js';
import express from "express";
 
const { authenticationVerifier, accessLevelVerifier, isAdminVerifier } = verifiers;

const router = express.Router();

router.get('/', isAdminVerifier, ProductController.get_products); 
router.post('/', isAdminVerifier, upload.single('image'), ProductController.create_product); 
router.get('/:id', isAdminVerifier, ProductController.get_product);
router.post('/:id', accessLevelVerifier, upload.single('image'), ProductController.update_product);
router.delete('/:id', accessLevelVerifier, ProductController.delete_product);
 
export default router;