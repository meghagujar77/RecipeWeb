

const express = require('express');
const { getRecipes,getRecipe,addRecipe,editRecipe,deleteRecipe } = require('../controller/recipe');

const router = express.Router();

// Get all recipes
router.get('/', getRecipes);

//Get recipe by id
router.get("/:id",getRecipe);
//add a new recipe
router.post("/",addRecipe);
//edit a recipe by id
router.put("/:id",editRecipe);
//delete a recipe by id
router.delete("/:id",deleteRecipe);

module.exports = router;