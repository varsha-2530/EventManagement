import express from "express";
import upload from "../middlewares/upload.js";
import { uploadCategoryDocument } from "../controllers/uploadImage.js";

const router = express.Router();

router.post("/img/:id", upload.single("file"), uploadCategoryDocument);

export default router;
    