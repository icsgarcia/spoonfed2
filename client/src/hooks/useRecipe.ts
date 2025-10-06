import api from "../utils/api";
import { useQuery, useMutation } from "@tanstack/react-query";
import type { Recipe } from "../types/recipeType";

const getRecipes = async () => {
    const response = await api.get("/recipes");
    return response.data;
};
const getRecipeById = async (id: string) => {
    const response = await api.get(`/recipes/${id}`);
    return response.data;
};
const getUserRecipes = async () => {
    const response = await api.get("/recipes/user");
    return response.data;
};
const createRecipes = async (recipe: Recipe) => {
    const response = await api.post("/recipes", recipe);
    return response.data;
};
const updateRecipes = async (id: string, recipe: Recipe) => {
    const response = await api.patch(`/recipes/${id}`, recipe);
    return response.data;
};
const deleteRecipes = async () => {
    const response = await api.delete("/recipes");
    return response.data;
};

export const useGetRecipes = () => {
    return useQuery({
        queryKey: ["recipes"],
        queryFn: getRecipes,
    });
};

export const useGetRecipeById = (id: string) => {
    return useQuery({
        queryKey: ["recipe", id],
        queryFn: () => getRecipeById(id),
        enabled: !!id,
    });
};

export const useGetUserRecipes = () => {
    return useQuery({
        queryKey: ["user-recipes"],
        queryFn: getUserRecipes,
    });
};

export const useCreateRecipe = () => {
    return useMutation({
        mutationFn: (recipe: Recipe) => createRecipes(recipe),
    });
};

export const useUpdateRecipe = () => {
    return useMutation({
        mutationFn: (params: { id: string; recipe: Recipe }) =>
            updateRecipes(params.id, params.recipe),
    });
};

export const useDeleteRecipe = () => {
    return useMutation({
        mutationFn: deleteRecipes,
    });
};
