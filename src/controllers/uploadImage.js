import CategoryModel from "../models/Category.js";
import imagekit from "../utils/imagekit.js"; 

export const uploadCategoryDocument = async (req, res) => {
  try {
    const { id: categoryId } = req.params;
    const { name } = req.body;
    const file = req.file;

    // Validation
    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    if (!name || name.trim() === "") {
      return res.status(400).json({ message: "Document name is required" });
    }

    // Upload to ImageKit
    const uploadResponse = await imagekit.upload({
      file: file.buffer,
      fileName: file.originalname,
      folder: `/category-documents/${categoryId}`, // Optional foldering
    });

    // Build the document object
    const document = {
      name: name.trim(),
      image: uploadResponse.url,
      uploadedAt: new Date(),
    };

    // Update category by pushing new document/image
    const updatedCategory = await CategoryModel.findByIdAndUpdate(
      categoryId,
      { $push: { images: document } }, // Assumes `images` is the right field
      { new: true }
    );

    if (!updatedCategory) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.status(200).json({
      message: "✅ Document uploaded and added to category",
      document,
      category: updatedCategory,
    });
  } catch (error) {
    console.error("❌ Error uploading document to category:", error.message);
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};
