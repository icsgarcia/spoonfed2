import { useGetRecipes } from "../hooks/useRecipe";
import { FaClock, FaUtensils, FaStar, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router";
import Layout from "../layouts/Layout";

function HomePage() {
    const { data, isPending, isError } = useGetRecipes();

    // Take first 5 recipes for popular section
    const popularRecipes = data?.slice(0, 5);

    // Take the next recipes for discover section
    const discoverRecipes = data?.slice(5, 13);

    if (isPending) {
        return (
            <Layout>
                <div className="flex justify-center items-center min-h-screen">
                    <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-gray-900"></div>
                </div>
            </Layout>
        );
    }

    if (isError) {
        return (
            <Layout>
                <div className="flex justify-center items-center min-h-screen">
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                        <p>Failed to load recipes. Please try again later.</p>
                    </div>
                </div>
            </Layout>
        );
    }
    return (
        <Layout>
            <div className="container mx-auto px-4 py-8">
                {/* Hero Section */}
                <div className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Delicious Recipes for Everyone
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Discover recipes that are easy to make and taste
                        incredible. Start your culinary adventure today!
                    </p>
                </div>

                {/* Popular Recipes - Bento Box Layout */}
                <section className="mb-16">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold">Popular Recipes</h2>
                        <Link
                            to="/recipes"
                            className="text-indigo-600 hover:text-indigo-800 flex items-center"
                        >
                            View all <FaArrowRight className="ml-2" />
                        </Link>
                    </div>

                    {popularRecipes && (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:grid-rows-2 md:grid-flow-dense">
                            {/* Featured Recipe - Large Tile */}
                            {popularRecipes[0] && (
                                <Link
                                    to={`/recipe/${popularRecipes[0]._id}`}
                                    className="md:col-span-2 md:row-span-2 group relative rounded-xl overflow-hidden shadow-lg bg-white"
                                >
                                    <div className="relative h-64 md:h-full">
                                        <img
                                            src={
                                                popularRecipes[0].image ||
                                                "https://via.placeholder.com/600x600?text=Recipe"
                                            }
                                            alt={popularRecipes[0].name}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                                            <div className="absolute top-4 right-4 bg-white rounded-full px-2 py-1 flex items-center">
                                                <FaStar className="text-yellow-500 mr-1" />
                                                <span className="font-bold">
                                                    {popularRecipes[0].rating?.toFixed(
                                                        1
                                                    ) || "4.5"}
                                                </span>
                                            </div>
                                            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                                                {popularRecipes[0].name}
                                            </h3>
                                            <p className="text-white/80 line-clamp-2">
                                                {popularRecipes[0].description}
                                            </p>
                                            <div className="flex gap-4 mt-3">
                                                <span className="text-white/90 flex items-center text-sm">
                                                    <FaClock className="mr-1" />{" "}
                                                    {popularRecipes[0]
                                                        .prepTimeMinutes +
                                                        popularRecipes[0]
                                                            .cookTimeMinutes}{" "}
                                                    min
                                                </span>
                                                <span className="text-white/90 flex items-center text-sm">
                                                    <FaUtensils className="mr-1" />{" "}
                                                    {
                                                        popularRecipes[0]
                                                            .difficulty
                                                    }
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            )}

                            {/* Other Popular Recipes */}
                            {popularRecipes.slice(1).map((recipe, index) => (
                                <Link
                                    key={recipe._id}
                                    to={`/recipe/${recipe._id}`}
                                    className="relative rounded-xl overflow-hidden shadow-lg bg-white group"
                                >
                                    <div className="h-48">
                                        <img
                                            src={
                                                recipe.image ||
                                                "https://via.placeholder.com/300x200?text=Recipe"
                                            }
                                            alt={recipe.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                        <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 flex items-center">
                                            <FaStar className="text-yellow-500 mr-1" />
                                            <span className="font-bold">
                                                {recipe.rating?.toFixed(1) ||
                                                    "4.0"}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-bold line-clamp-1">
                                            {recipe.name}
                                        </h3>
                                        <p className="text-gray-600 text-sm line-clamp-2 mt-1">
                                            {recipe.description}
                                        </p>
                                        <div className="flex justify-between text-sm text-gray-500 mt-2">
                                            <span className="flex items-center">
                                                <FaClock className="mr-1" />{" "}
                                                {recipe.prepTimeMinutes +
                                                    recipe.cookTimeMinutes}{" "}
                                                min
                                            </span>
                                            <span className="flex items-center">
                                                <FaUtensils className="mr-1" />{" "}
                                                {recipe.difficulty}
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </section>

                {/* Discover Recipes - Regular Grid */}
                <section>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold">Discover Recipes</h2>
                        <Link
                            to="/recipes"
                            className="text-indigo-600 hover:text-indigo-800 flex items-center"
                        >
                            Explore all <FaArrowRight className="ml-2" />
                        </Link>
                    </div>

                    {discoverRecipes && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {discoverRecipes.map((recipe) => (
                                <Link
                                    key={recipe._id}
                                    to={`/recipe/${recipe._id}`}
                                    className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
                                >
                                    <div className="relative">
                                        <img
                                            src={
                                                recipe.image ||
                                                "https://via.placeholder.com/300x200?text=Recipe"
                                            }
                                            alt={recipe.name}
                                            className="w-full h-48 object-cover"
                                        />
                                        <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 flex items-center">
                                            <FaStar className="text-yellow-500 mr-1" />
                                            <span className="font-bold">
                                                {recipe.rating?.toFixed(1) ||
                                                    "4.0"}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-bold mb-1 line-clamp-1">
                                            {recipe.name}
                                        </h3>
                                        <p className="text-gray-600 text-sm line-clamp-2 mb-2">
                                            {recipe.description}
                                        </p>

                                        {/* Recipe Tags */}
                                        <div className="flex flex-wrap gap-1 mb-3">
                                            {recipe.tags
                                                ?.slice(0, 2)
                                                .map((tag, i) => (
                                                    <span
                                                        key={i}
                                                        className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                        </div>

                                        <div className="flex justify-between text-sm text-gray-500">
                                            <span className="flex items-center">
                                                <FaClock className="mr-1" />{" "}
                                                {recipe.prepTimeMinutes +
                                                    recipe.cookTimeMinutes}{" "}
                                                min
                                            </span>
                                            <span className="flex items-center">
                                                <FaUtensils className="mr-1" />{" "}
                                                {recipe.difficulty}
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                    {/* "Load More" button for mobile screens */}
                    <div className="mt-8 text-center md:hidden">
                        <Link
                            to="/recipes"
                            className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
                        >
                            Load More Recipes
                        </Link>
                    </div>
                </section>

                {/* Optional: Categories or Cuisine Types */}
                <section className="mt-16 mb-8">
                    <h2 className="text-2xl font-bold mb-6">
                        Browse by Category
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {["Italian", "Asian", "Mexican", "Desserts"].map(
                            (category) => (
                                <div
                                    key={category}
                                    className="relative h-32 rounded-lg overflow-hidden group"
                                >
                                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>
                                    <img
                                        src={`https://source.unsplash.com/300x200?${category.toLowerCase()},food`}
                                        alt={category}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <h3 className="text-xl font-bold text-white">
                                            {category}
                                        </h3>
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                </section>
            </div>
        </Layout>
    );
}

export default HomePage;
