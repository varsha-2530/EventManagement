    import express from 'express';  
    import { createCategory, deleteCategory, getAllCategories, getCategoryById, updateCategory } from '../controllers/categoriesController.js';
    import upload from '../middlewares/upload.js';
    const router = express.Router();

    router.post('/AddCategory',createCategory);
    router.get('/getAllCategories',getAllCategories)
    router.get('/getAllCategories/:id', getCategoryById)
    router.put('/updateCategory/:id ', updateCategory)
    router.delete('/deleteCategory/:id',deleteCategory)

    export default router;  
