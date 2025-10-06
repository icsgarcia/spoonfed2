import { useState } from "react";
import { useGetRecipes } from "../hooks/useRecipe";
import Layout from "../layouts/Layout";
import { FaSearch, FaBookmark, FaClock, FaHeart } from "react-icons/fa";
import { Link } from "react-router";

function SavedRecipesPage() {
    const { data, isPending, isError } = useGetRecipes();
    const [searchTerm, setSearchTerm] = useState("");

    // Filter recipes based on search term
    // In a real app, you would filter only saved recipes
    const savedRecipes = data?.filter((recipe) => recipe.isPublic); // Placeholder filter
    const filteredRecipes = savedRecipes?.filter((recipe) =>
        recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Layout>
            {/* Hero Section with Background Image */}
            <div className="relative bg-gray-900 text-white">
                {/* Background Image */}
                <div className="absolute inset-0 overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1505935428862-770b6f24f629?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                        alt="Cooking collection"
                        className="w-full h-full object-cover opacity-50"
                    />
                </div>

                {/* Content */}
                <div className="relative container mx-auto px-4 py-16 md:py-24">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Saved Recipes
                        </h1>
                        <p className="text-xl mb-8 text-gray-200">
                            Your collection of favorite recipes from around the
                            world
                        </p>

                        {/* Search Bar */}
                        <div className="relative max-w-lg">
                            <input
                                type="text"
                                placeholder="Search saved recipes..."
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
                {/* Stats/Summary Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center">
                        <div className="rounded-full bg-blue-100 p-3 mr-4">
                            <FaBookmark className="text-blue-600 text-xl" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold">
                                {savedRecipes?.length || 0}
                            </div>
                            <div className="text-gray-500">
                                Total Saved Recipes
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center">
                        <div className="rounded-full bg-green-100 p-3 mr-4">
                            <FaClock className="text-green-600 text-xl" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold">
                                {savedRecipes?.filter(
                                    (savedRecipe) =>
                                        savedRecipe.prepTimeMinutes < 30
                                ).length || 0}
                            </div>
                            <div className="text-gray-500">
                                Quick Recipes (&lt; 30 min)
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center">
                        <div className="rounded-full bg-red-100 p-3 mr-4">
                            <FaHeart className="text-red-600 text-xl" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold">
                                {savedRecipes?.filter(
                                    (savedRecipe) => savedRecipe.rating > 4
                                ).length || 0}
                            </div>
                            <div className="text-gray-500">
                                Highly Rated (&gt; 4 stars)
                            </div>
                        </div>
                    </div>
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
                            Unable to load your saved recipes. Please try again
                            later.
                        </p>
                    </div>
                )}

                {/* Empty State */}
                {!isPending && !isError && filteredRecipes?.length === 0 && (
                    <div className="text-center py-16 bg-gray-50 rounded-lg">
                        <img
                            src="https://illustrations.popsy.co/amber/taking-notes.svg"
                            alt="No saved recipes"
                            className="w-48 h-48 mx-auto mb-6"
                        />
                        <h3 className="text-xl font-medium text-gray-700 mb-2">
                            {searchTerm
                                ? "No matching recipes found"
                                : "No saved recipes yet"}
                        </h3>
                        <p className="text-gray-500 mb-6 max-w-md mx-auto">
                            {searchTerm
                                ? "Try a different search term or clear your search"
                                : "Start exploring and save recipes you love to build your collection"}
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
                                to="/"
                                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                            >
                                Discover Recipes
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
                            {filteredRecipes.map((recipe) => (
                                <div
                                    key={recipe._id}
                                    className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow border border-gray-200"
                                >
                                    {/* Recipe Image with Save Button */}
                                    <div className="relative">
                                        <Link to={`/recipe/${recipe._id}`}>
                                            <img
                                                src={
                                                    recipe.image ||
                                                    "https://via.placeholder.com/400x300?text=No+Image"
                                                }
                                                alt={recipe.name}
                                                className="w-full h-48 object-cover"
                                            />
                                        </Link>
                                        <button
                                            className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md text-red-500 hover:text-red-700 transition-colors"
                                            aria-label="Remove from saved"
                                        >
                                            <FaHeart />
                                        </button>
                                    </div>

                                    {/* Recipe Details */}
                                    <div className="p-4">
                                        <Link to={`/recipe/${recipe._id}`}>
                                            <h3 className="font-bold text-lg mb-2 hover:text-indigo-600 transition-colors line-clamp-2">
                                                {recipe.name}
                                            </h3>
                                        </Link>

                                        {/* Recipe Info */}
                                        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                                            <div className="flex items-center">
                                                <FaClock className="mr-1" />
                                                <span>
                                                    {recipe.prepTimeMinutes +
                                                        recipe.cookTimeMinutes}{" "}
                                                    min
                                                </span>
                                            </div>
                                            <span className="px-2 py-1 bg-gray-100 rounded-full text-xs capitalize">
                                                {recipe.difficulty || "Medium"}
                                            </span>
                                        </div>

                                        <p className="text-gray-600 mb-4 line-clamp-2">
                                            {recipe.description}
                                        </p>

                                        {/* Tags */}
                                        <div className="flex flex-wrap gap-1 mt-auto">
                                            {recipe.tags
                                                ?.slice(0, 3)
                                                .map((tag, index) => (
                                                    <span
                                                        key={index}
                                                        className="bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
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

export default SavedRecipesPage;
