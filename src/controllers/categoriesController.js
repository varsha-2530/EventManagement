import CategoryModel from "../models/Category.js";

export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Check if category already exists
    const existing = await CategoryModel.findOne({
      name: name.toLowerCase().trim(),
    });
    if (existing) {
      return res.status(400).json({ error: "Category already exists" });
    }

    const category = new CategoryModel({ name, description });
    await category.save();

    res.status(201).json(category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
