const Recipes = require('../models/recipe');

const getRecipes = async (req, res) => {
    try {
        const recipes = await Recipes.find();

        res.status(200).json({
            success: true,
            recipes
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch recipes"
        });
    }
};
const getRecipe =async(req, res) => {
   const recipe =await Recipes.findById(req.params.id);
   res.json(recipe);
}


const addRecipe = async (req, res) => {
    const {
        title,
        Ingredient,
        Instruction,
        Time,
        Coverimg
    } = req.body;

    const instruction = Instruction || Instruction;

    if (!title || !Array.isArray(Ingredient) || Ingredient.length === 0 || !instruction) {
        return res.status(400).json({ message: "Required fields can't be empty" });
    }

    try {
        const newRecipe = await Recipes.create({
            title,
            Ingredient,
            Instruction: instruction,
            Time,
            Coverimg
        });

        return res.status(201).json(newRecipe);
    } catch (error) {
        return res.status(500).json({
            message: "Failed to create recipe",
            error: error.message
        });
    }
};
const editRecipe = async (req, res) => {
    const { title, Ingredient, Instruction, Time, Coverimg } = req.body;

    try {
        const updatedRecipe = await Recipes.findByIdAndUpdate(
            req.params.id,
            {
                title,
                Ingredient,
                Instruction,
                Time,
                Coverimg
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedRecipe) {
            return res.status(404).json({
                success: false,
                message: "Recipe not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Recipe updated successfully",
            recipes: updatedRecipe
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update recipe",
            error: error.message
        });
    }
};
const deleteRecipe = async (req, res) => {
    try {
        const deletedRecipe = await Recipes.findByIdAndDelete(
            req.params.id
        );

        if (!deletedRecipe) {
            return res.status(404).json({
                success: false,
                message: "Recipe not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Recipe deleted successfully",
            recipes: deletedRecipe
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete recipe",
            error: error.message
        });
    }
};

module.exports = { getRecipes, getRecipe, addRecipe, editRecipe, deleteRecipe };