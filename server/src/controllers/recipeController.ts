import { Request, Response } from "express";
import Recipe from "../models/recipe.js";
import axios from "axios";

interface Recipe {
    name: string;
    description: string;
    image: string;
    ingredients: string[];
    instructions: string[];
    prepTimeMinutes: number;
    cookTimeMinutes: number;
    servings: number;
    difficulty: string;
    cuisine: string;
    caloriesPerServing: number;
    mealType: string[];
    rating: number;
    tags: string[];
    isPublic: boolean;
    userId: string;
}

// Public API
export const getPublicAPIRecipes = async (req: Request, res: Response) => {
    try {
        const { data } = await axios.get("https://dummyjson.com/recipes");
        const recipes = data.recipes;
        const exisitingRecipes = await Recipe.find({
            name: {
                $in: recipes.map((recipe: { name: string }) => recipe.name),
            },
        });
        if (exisitingRecipes.length > 0)
            return res.json({ msg: "Recipes already exist", exisitingRecipes });
        const newRecipes = recipes.map((recipe: Recipe) => ({
            ...recipe,
            isPublic: true,
        }));
        await Recipe.insertMany(newRecipes);
        res.status(201);
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};

// Create
export const createRecipe = async (req: Request, res: Response) => {
    try {
        const newRecipe = new Recipe(req.body);
        const recipe = await newRecipe.save();
        res.status(201).json(recipe);
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};

// Read
export const getRecipes = async (req: Request, res: Response) => {
    try {
        const recipes = await Recipe.find();
        res.status(200).json(recipes);
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};

export const getRecipeById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const recipe = await Recipe.findById(id);
        if (!recipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }
        res.status(200).json(recipe);
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};

export const getUserRecipes = async (req: Request, res: Response) => {
    const userId = req.user?.userId;
    try {
        const recipes = await Recipe.find({ userId });
        res.status(200).json(recipes);
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};

// Update
export const updateRecipe = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const updatedRecipe = await Recipe.findByIdAndUpdate(id, req.body, {
            new: true,
        });
        if (!updatedRecipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }
        res.status(200).json(updatedRecipe);
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};

// Delete
export const deleteRecipe = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const deletedRecipe = await Recipe.findByIdAndDelete(id);
        if (!deletedRecipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }
        res.status(200).json({ message: "Recipe deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};
