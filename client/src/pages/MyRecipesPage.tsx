import { useState } from "react";
import { useGetUserRecipes } from "../hooks/useRecipe";
import Layout from "../layouts/Layout";
import { FaPlus, FaClock, FaEdit, FaTrash, FaSearch } from "react-icons/fa";
import { Link } from "react-router";
import type { Recipe } from "../types/recipeType";

function MyRecipesPage() {
    const { data: recipes, isPending, isError } = useGetUserRecipes();
    const [searchTerm, setSearchTerm] = useState("");

    // Filter recipes based on search term
    const filteredRecipes = recipes?.filter((recipe: Recipe) =>
        recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return (
        <Layout>
            {/* Hero Section with Background Image */}
            <div className="relative bg-gray-900 text-white">
                {/* Background Image */}
                <div className="absolute inset-0 overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1543339308-43e59d6b73a6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                        alt="Cooking ingredients"
                        className="w-full h-full object-cover opacity-50"
                    />
                </div>

                {/* Content */}
                <div className="relative container mx-auto px-4 py-16 md:py-24">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            My Recipes
                        </h1>
                        <p className="text-xl mb-8 text-gray-200">
                            Your personal collection of culinary creations
                        </p>

                        {/* Search Bar */}
                        <div className="relative max-w-lg">
                            <input
                                type="text"
                                placeholder="Search your recipes..."
                                className="w-full px-4 py-3 pl-12 pr-10 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-8">
                {/* Heading with Add Recipe Button */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                    <h2 className="text-2xl font-bold mb-4 md:mb-0">
                        Your Recipe Collection
                    </h2>
                    <Link
                        to="/new-recipe"
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors"
                    >
                        <FaPlus className="mr-2" /> Add New Recipe
                    </Link>
                </div>

                {/* Loading State */}
                {isPending && (
                    <div className="flex justify-center items-center py-16">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-600"></div>
                    </div>
                )}

                {/* Error State */}
                {isError && (
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded mb-6">
                        <p>
                            Unable to load your recipes. Please try again later.
                        </p>
                    </div>
                )}

                {/* Empty State */}
                {!isPending && !isError && filteredRecipes?.length === 0 && (
                    <div className="text-center py-16 bg-gray-50 rounded-lg">
                        <img
                            src="https://illustrations.popsy.co/amber/chef-with-empty-plate.svg"
                            alt="No recipes found"
                            className="w-48 h-48 mx-auto mb-6"
                        />
                        <h3 className="text-xl font-medium text-gray-700 mb-2">
                            {searchTerm
                                ? "No matching recipes found"
                                : "Your recipe collection is empty"}
                        </h3>
                        <p className="text-gray-500 mb-6 max-w-md mx-auto">
                            {searchTerm
                                ? "Try a different search term or clear your search"
                                : "Start adding your favorite recipes to build your collection"}
                        </p>
                        {searchTerm ? (
                            <button
                                onClick={() => setSearchTerm("")}
                                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                            >
                                Clear Search
                            </button>
                        ) : (
                            <Link
                                to="/recipes/new"
                                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                            >
                                Create First Recipe
                            </Link>
                        )}
                    </div>
                )}

                {/* Recipe Grid */}
                {!isPending &&
                    !isError &&
                    filteredRecipes &&
                    filteredRecipes.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredRecipes.map((recipe: Recipe) => (
                                <div
                                    key={recipe._id}
                                    className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow border border-gray-200"
                                >
                                    {/* Recipe Image */}
                                    <Link to={`/recipe/${recipe._id}`}>
                                        <div className="relative h-48 overflow-hidden">
                                            <img
                                                src={
                                                    recipe.image ||
                                                    "https://via.placeholder.com/400x300?text=No+Image"
                                                }
                                                alt={recipe.name}
                                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                            />
                                        </div>
                                    </Link>

                                    {/* Recipe Details */}
                                    <div className="p-4">
                                        <Link to={`/recipe/${recipe._id}`}>
                                            <h3 className="font-bold text-lg mb-2 hover:text-indigo-600 transition-colors">
                                                {recipe.name}
                                            </h3>
                                        </Link>

                                        {/* Recipe Metadata */}
                                        <div className="flex items-center text-gray-500 text-sm mb-3">
                                            <FaClock className="mr-1" />
                                            <span>
                                                {recipe.prepTimeMinutes +
                                                    recipe.cookTimeMinutes}{" "}
                                                min
                                            </span>
                                            <span className="mx-2">•</span>
                                            <span className="capitalize">
                                                {recipe.difficulty}
                                            </span>
                                        </div>

                                        <p className="text-gray-600 mb-4 line-clamp-2">
                                            {recipe.description}
                                        </p>

                                        {/* Action Buttons */}
                                        <div className="flex justify-between pt-2 border-t border-gray-100">
                                            <Link
                                                to={`/update-recipe/${recipe._id}`}
                                                className="text-indigo-600 hover:text-indigo-800 flex items-center"
                                            >
                                                <FaEdit className="mr-1" /> Edit
                                            </Link>
                                            <button
                                                className="text-red-500 hover:text-red-700 flex items-center"
                                                // onClick={() => handleDelete(recipe._id)}
                                            >
                                                <FaTrash className="mr-1" />{" "}
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
            </div>
        </Layout>
    );
}

export default MyRecipesPage;
