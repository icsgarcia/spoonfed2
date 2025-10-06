import { useGetRecipeById } from "../hooks/useRecipe";
import { useParams } from "react-router";
import Layout from "../layouts/Layout";
import { useState } from "react";
import {
    FaClock,
    FaUtensils,
    FaFire,
    FaUser,
    FaPrint,
    FaShare,
    FaHeart,
    FaHeartbeat,
    FaStar,
    FaCheck,
} from "react-icons/fa";

function RecipePage() {
    const { id } = useParams<{ id: string }>();
    const { data: recipe, isPending, isError } = useGetRecipeById(id as string);
    const [servingsCount, setServingsCount] = useState<number>(
        recipe?.servings || 4
    );
    const [saved, setSaved] = useState<boolean>(false);

    const handlePrint = () => {
        window.print();
    };

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: recipe?.name,
                text: recipe?.description,
                url: window.location.href,
            });
        }
    };

    if (isPending) {
        return (
            <Layout>
                <div className="flex justify-center items-center min-h-[50vh]">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-600"></div>
                </div>
            </Layout>
        );
    }

    if (isError || !recipe) {
        return (
            <Layout>
                <div className="container mx-auto px-4 py-8">
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded">
                        <p>
                            Unable to load recipe. It may have been deleted or
                            you may not have permission to view it.
                        </p>
                    </div>
                </div>
            </Layout>
        );
    }
    return (
        <Layout>
            <div className="bg-gray-50">
                {/* Hero Section with Image */}
                <div className="relative w-full h-72 md:h-96 lg:h-[500px] overflow-hidden">
                    <img
                        src={
                            recipe.image ||
                            "https://via.placeholder.com/1200x800?text=No+Recipe+Image"
                        }
                        alt={recipe.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <div className="container mx-auto">
                            <div className="flex items-center space-x-2 mb-2">
                                {recipe.mealType.map((type, index) => (
                                    <span
                                        key={index}
                                        className="bg-indigo-500 text-white text-xs px-2 py-1 rounded-full"
                                    >
                                        {type}
                                    </span>
                                ))}
                            </div>
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">
                                {recipe.name}
                            </h1>

                            {/* Rating */}
                            <div className="flex items-center mb-4">
                                <div className="flex mr-2">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar
                                            key={i}
                                            className={`${
                                                i < Math.floor(recipe.rating)
                                                    ? "text-yellow-400"
                                                    : "text-gray-300"
                                            } mr-1`}
                                        />
                                    ))}
                                </div>
                                <span className="text-white">
                                    {recipe.rating.toFixed(1)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 py-8">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Main Content */}
                        <div className="lg:w-2/3">
                            {/* Recipe Info Cards */}
                            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="text-center">
                                        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 mx-auto mb-2">
                                            <FaClock className="text-indigo-600" />
                                        </div>
                                        <p className="text-sm text-gray-500">
                                            Prep Time
                                        </p>
                                        <p className="font-semibold">
                                            {recipe.prepTimeMinutes} min
                                        </p>
                                    </div>

                                    <div className="text-center">
                                        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 mx-auto mb-2">
                                            <FaUtensils className="text-indigo-600" />
                                        </div>
                                        <p className="text-sm text-gray-500">
                                            Cook Time
                                        </p>
                                        <p className="font-semibold">
                                            {recipe.cookTimeMinutes} min
                                        </p>
                                    </div>

                                    <div className="text-center">
                                        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 mx-auto mb-2">
                                            <FaUser className="text-indigo-600" />
                                        </div>
                                        <p className="text-sm text-gray-500">
                                            Servings
                                        </p>
                                        <div className="flex items-center justify-center">
                                            <button
                                                onClick={() =>
                                                    setServingsCount((prev) =>
                                                        Math.max(1, prev - 1)
                                                    )
                                                }
                                                className="px-2 py-1 bg-gray-200 rounded-l-md"
                                            >
                                                -
                                            </button>
                                            <span className="px-3 font-semibold">
                                                {servingsCount}
                                            </span>
                                            <button
                                                onClick={() =>
                                                    setServingsCount(
                                                        (prev) => prev + 1
                                                    )
                                                }
                                                className="px-2 py-1 bg-gray-200 rounded-r-md"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <div className="text-center">
                                        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 mx-auto mb-2">
                                            <FaFire className="text-indigo-600" />
                                        </div>
                                        <p className="text-sm text-gray-500">
                                            Calories
                                        </p>
                                        <p className="font-semibold">
                                            {Math.round(
                                                (recipe.caloriesPerServing *
                                                    servingsCount) /
                                                    recipe.servings
                                            )}{" "}
                                            cal
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <h2 className="text-xl font-bold mb-4">
                                        About This Recipe
                                    </h2>
                                    <p className="text-gray-700">
                                        {recipe.description}
                                    </p>
                                </div>

                                <div className="mt-6 flex flex-wrap gap-2">
                                    <div className="bg-gray-100 rounded-full px-3 py-1">
                                        <span className="font-medium">
                                            Cuisine:
                                        </span>{" "}
                                        {recipe.cuisine}
                                    </div>
                                    <div className="bg-gray-100 rounded-full px-3 py-1">
                                        <span className="font-medium">
                                            Difficulty:
                                        </span>{" "}
                                        {recipe.difficulty}
                                    </div>
                                </div>
                            </div>

                            {/* Ingredients */}
                            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                                <h2 className="text-xl font-bold mb-4">
                                    Ingredients
                                </h2>
                                <ul className="space-y-3">
                                    {recipe.ingredients.map(
                                        (ingredient, index) => (
                                            <li
                                                key={index}
                                                className="flex items-start"
                                            >
                                                <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-indigo-100 mr-3 mt-0.5">
                                                    <FaCheck className="h-3 w-3 text-indigo-600" />
                                                </span>
                                                <span className="text-gray-700">
                                                    {ingredient}
                                                </span>
                                            </li>
                                        )
                                    )}
                                </ul>
                            </div>

                            {/* Instructions */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-xl font-bold mb-4">
                                    Instructions
                                </h2>
                                <ol className="space-y-6">
                                    {recipe.instructions.map(
                                        (instruction, index) => (
                                            <li key={index} className="flex">
                                                <div className="flex-shrink-0 mr-4">
                                                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-indigo-500 text-white font-bold">
                                                        {index + 1}
                                                    </div>
                                                </div>
                                                <div className="pt-1">
                                                    <p className="text-gray-700">
                                                        {instruction}
                                                    </p>
                                                </div>
                                            </li>
                                        )
                                    )}
                                </ol>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:w-1/3">
                            {/* Action Buttons */}
                            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                                <div className="grid grid-cols-3 gap-4">
                                    <button
                                        onClick={() => setSaved(!saved)}
                                        className="flex flex-col items-center justify-center p-3 rounded-lg hover:bg-gray-100 transition-colors"
                                    >
                                        {saved ? (
                                            <FaHeart className="text-red-500 text-xl mb-1" />
                                        ) : (
                                            <FaHeartbeat className="text-gray-600 text-xl mb-1" />
                                        )}
                                        <span className="text-sm">
                                            {saved ? "Saved" : "Save"}
                                        </span>
                                    </button>

                                    <button
                                        onClick={handlePrint}
                                        className="flex flex-col items-center justify-center p-3 rounded-lg hover:bg-gray-100 transition-colors"
                                    >
                                        <FaPrint className="text-gray-600 text-xl mb-1" />
                                        <span className="text-sm">Print</span>
                                    </button>

                                    <button
                                        onClick={handleShare}
                                        className="flex flex-col items-center justify-center p-3 rounded-lg hover:bg-gray-100 transition-colors"
                                    >
                                        <FaShare className="text-gray-600 text-xl mb-1" />
                                        <span className="text-sm">Share</span>
                                    </button>
                                </div>
                            </div>

                            {/* Tags */}
                            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                                <h3 className="text-lg font-bold mb-3">Tags</h3>
                                <div className="flex flex-wrap gap-2">
                                    {recipe.tags.map((tag, index) => (
                                        <span
                                            key={index}
                                            className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm hover:bg-gray-200 cursor-pointer transition-colors"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* You Might Also Like - Placeholder */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h3 className="text-lg font-bold mb-4">
                                    You Might Also Like
                                </h3>
                                <div className="space-y-4">
                                    {[1, 2, 3].map((item) => (
                                        <div
                                            key={item}
                                            className="flex items-center"
                                        >
                                            <div className="h-16 w-16 flex-shrink-0 rounded-md overflow-hidden">
                                                <img
                                                    src={`https://source.unsplash.com/100x100?food&random=${item}`}
                                                    alt="Related recipe"
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                            <div className="ml-3">
                                                <h4 className="font-medium">
                                                    Similar Recipe {item}
                                                </h4>
                                                <div className="flex items-center text-sm text-gray-500">
                                                    <FaClock className="mr-1 h-3 w-3" />
                                                    <span>{15 * item} min</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default RecipePage;
