import { Router } from "express";
import {
    getPublicAPIRecipes,
    createRecipe,
    getRecipes,
    getRecipeById,
    getUserRecipes,
    updateRecipe,
    deleteRecipe,
} from "../controllers/recipeController.js";
import { authenticateToken } from "../middlewares/authMiddleware.js";

const recipeRouter = Router();

recipeRouter.get("/store-public-recipes", getPublicAPIRecipes);
recipeRouter.get("/", getRecipes);
recipeRouter.get("/user", authenticateToken, getUserRecipes);
recipeRouter.post("/", authenticateToken, createRecipe);
recipeRouter.patch("/:id", authenticateToken, updateRecipe);
recipeRouter.delete("/:id", authenticateToken, deleteRecipe);

recipeRouter.get("/:id", getRecipeById);

export default recipeRouter;
