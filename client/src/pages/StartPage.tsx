import { useGetRecipes } from "../hooks/useRecipe";
import { FaClock, FaUtensils, FaStar } from "react-icons/fa";

import { Link } from "react-router";
import StartPageLayout from "../layouts/StartPageLayout";

function StartPage() {
    const { data, isPending, isError } = useGetRecipes();

    if (isPending) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-gray-900"></div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    <p>Failed to load recipes. Please try again later.</p>
                </div>
            </div>
        );
    }
    return (
        <StartPageLayout>
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-center mb-8">
                    Explore Recipes
                </h1>

                {data && data.length === 0 ? (
                    <div className="text-center py-10">
                        <p className="text-gray-500">No recipes found.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {data.map((recipe) => (
                            <Link
                                to={`/recipe/${recipe._id}`}
                                key={recipe._id}
                                className="block transition transform hover:scale-105"
                            >
                                <div className="bg-white rounded-lg overflow-hidden shadow-lg h-full flex flex-col">
                                    <div className="relative pb-2/3">
                                        <img
                                            className="h-48 w-full object-cover"
                                            src={
                                                recipe.image ||
                                                "https://via.placeholder.com/300x200?text=No+Image"
                                            }
                                            alt={recipe.name}
                                        />
                                        <div className="absolute top-0 right-0 bg-white m-2 px-2 py-1 rounded-md">
                                            <div className="flex items-center">
                                                <FaStar className="text-yellow-400 mr-1" />
                                                <span>
                                                    {recipe.rating?.toFixed(
                                                        1
                                                    ) || "N/A"}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-4 flex-grow">
                                        <h2 className="font-bold text-xl mb-2 line-clamp-2">
                                            {recipe.name}
                                        </h2>
                                        <p className="text-gray-600 text-sm line-clamp-3 mb-3">
                                            {recipe.description}
                                        </p>

                                        <div className="flex justify-between text-sm text-gray-500 mt-auto">
                                            <div className="flex items-center">
                                                <FaClock className="mr-1" />
                                                <span>
                                                    {recipe.prepTimeMinutes +
                                                        recipe.cookTimeMinutes}{" "}
                                                    min
                                                </span>
                                            </div>
                                            <div className="flex items-center">
                                                <FaUtensils className="mr-1" />
                                                <span>{recipe.difficulty}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="px-4 pb-3 pt-2 bg-gray-50">
                                        <div className="flex flex-wrap gap-1">
                                            {recipe.tags
                                                ?.slice(0, 3)
                                                .map((tag, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </StartPageLayout>
    );
}

export default StartPage;
