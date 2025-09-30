import express from 'express';  
import { createCategory } from '../controllers/categoriesController.js';

const router = express.Router();

router.post('/AddCategory', createCategory);

export default router;  
