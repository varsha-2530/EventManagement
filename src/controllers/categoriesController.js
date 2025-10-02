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


export const getAllCategories = async (req, res) => {
  try {
    const categories = await CategoryModel.find();
    res.status(200).json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};  


export const getCategoryById = async (req, res) => {
  try {
    const category = await CategoryModel.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.status(200).json(category);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};




export const updateCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Optional: check if name already exists and is not the current one
    const existing = await CategoryModel.findOne({
      name: name.toLowerCase().trim(),
      _id: { $ne: req.params.id },
    });
    if (existing) {
      return res.status(400).json({ error: "Another category with this name already exists" });
    }

    const updatedCategory = await CategoryModel.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { new: true, runValidators: true }
    );

    if (!updatedCategory) {
      return res.status(404).json({ error: "Category not found" });
    }

    res.status(200).json(updatedCategory);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};



export const deleteCategory = async (req, res) => {
  try {
    const deleted = await CategoryModel.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.status(200).json({ message: "Category deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
