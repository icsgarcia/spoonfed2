import { useNavigate, useParams } from "react-router";
import { useGetRecipeById, useUpdateRecipe } from "../hooks/useRecipe";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { Recipe } from "../types/recipeType";
import { useAuth } from "../contexts/AuthContext";
import Layout from "../layouts/Layout";
import { FaPlus, FaSave, FaSpinner, FaTrash, FaUpload } from "react-icons/fa";

function UpdateRecipePage() {
    const { id } = useParams<{ id: string }>();
    const { user } = useAuth();
    const navigate = useNavigate();
    const {
        data: recipe,
        isPending: isLoadingRecipe,
        isError,
    } = useGetRecipeById(id || "");
    const updateRecipe = useUpdateRecipe();

    // Form state
    const [form, setForm] = useState<Recipe>({
        name: "",
        description: "",
        image: "",
        ingredients: [""],
        instructions: [""],
        prepTimeMinutes: 0,
        cookTimeMinutes: 0,
        servings: 2,
        difficulty: "medium",
        cuisine: "",
        caloriesPerServing: 0,
        mealType: [],
        tags: [""],
        isPublic: true,
        rating: 0,
        userId: user?.id || "",
    });

    // Update form state when recipe data is loaded
    useEffect(() => {
        if (recipe) {
            setForm(recipe);
        }
    }, [recipe]);

    // Check if user is the owner of the recipe
    useEffect(() => {
        if (recipe && user && recipe.userId !== user.id) {
            // Redirect if not the owner
            alert("You don't have permission to edit this recipe");
            navigate("/my-recipes");
        }
    }, [recipe, user, navigate]);

    // Temporary values for adding arrays
    const [newIngredient, setNewIngredient] = useState("");
    const [newInstruction, setNewInstruction] = useState("");
    const [newTag, setNewTag] = useState("");

    // Handle text and number inputs
    const handleInputChange = (
        e: ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value, type } = e.target;

        // Handle number inputs
        if (type === "number") {
            setForm((prev) => ({ ...prev, [name]: Number(value) }));
        }
        // Handle checkbox
        else if (type === "checkbox") {
            const checked = (e.target as HTMLInputElement).checked;
            setForm((prev) => ({ ...prev, [name]: checked }));
        }
        // Handle text inputs
        else {
            setForm((prev) => ({ ...prev, [name]: value }));
        }
    };

    // Handle meal type checkboxes
    const handleMealTypeChange = (type: string) => {
        setForm((prev) => {
            if (prev.mealType.includes(type)) {
                return {
                    ...prev,
                    mealType: prev.mealType.filter((item) => item !== type),
                };
            } else {
                return { ...prev, mealType: [...prev.mealType, type] };
            }
        });
    };

    // Handle arrays (ingredients, instructions, tags)
    const addIngredient = () => {
        if (newIngredient.trim() !== "") {
            setForm((prev) => ({
                ...prev,
                ingredients: [...prev.ingredients, newIngredient],
            }));
            setNewIngredient("");
        }
    };

    const removeIngredient = (index: number) => {
        setForm((prev) => ({
            ...prev,
            ingredients: prev.ingredients.filter((_, i) => i !== index),
        }));
    };

    const addInstruction = () => {
        if (newInstruction.trim() !== "") {
            setForm((prev) => ({
                ...prev,
                instructions: [...prev.instructions, newInstruction],
            }));
            setNewInstruction("");
        }
    };

    const removeInstruction = (index: number) => {
        setForm((prev) => ({
            ...prev,
            instructions: prev.instructions.filter((_, i) => i !== index),
        }));
    };

    const addTag = () => {
        if (newTag.trim() !== "" && !form.tags.includes(newTag)) {
            setForm((prev) => ({
                ...prev,
                tags: [...prev.tags.filter((t) => t !== ""), newTag],
            }));
            setNewTag("");
        }
    };

    const removeTag = (index: number) => {
        setForm((prev) => ({
            ...prev,
            tags: prev.tags.filter((_, i) => i !== index),
        }));
    };

    // Handle image upload (placeholder for now)
    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // In a real app, you would upload this to a server or cloud storage
            // For now, create a local URL
            const imageUrl = URL.createObjectURL(file);
            setForm((prev) => ({ ...prev, image: imageUrl }));
        }
    };

    // Handle form submission
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        // Basic validation
        if (
            form.name.trim() === "" ||
            form.ingredients.length === 0 ||
            form.instructions.length === 0
        ) {
            alert("Please fill out all required fields");
            return;
        }

        try {
            // Clean up empty entries
            const cleanedForm = {
                ...form,
                ingredients: form.ingredients.filter((i) => i.trim() !== ""),
                instructions: form.instructions.filter((i) => i.trim() !== ""),
                tags: form.tags.filter((t) => t.trim() !== ""),
            };

            await updateRecipe.mutateAsync({
                id: id as string,
                recipe: cleanedForm,
            });
            alert("Recipe updated successfully!");
            navigate("/my-recipes");
        } catch (error) {
            console.error("Error updating recipe:", error);
            alert("Failed to update recipe. Please try again.");
        }
    };

    // Show loading state
    if (isLoadingRecipe) {
        return (
            <Layout>
                <div className="min-h-screen flex justify-center items-center">
                    <FaSpinner className="animate-spin text-4xl text-indigo-600" />
                    <span className="ml-2 text-xl">Loading recipe...</span>
                </div>
            </Layout>
        );
    }

    // Show error state
    if (isError || !recipe) {
        return (
            <Layout>
                <div className="min-h-screen flex flex-col justify-center items-center p-4">
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded w-full max-w-md">
                        <p className="font-bold">Error</p>
                        <p>
                            This recipe could not be found or you don't have
                            permission to edit it.
                        </p>
                    </div>
                    <button
                        onClick={() => navigate("/my-recipes")}
                        className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                    >
                        Return to My Recipes
                    </button>
                </div>
            </Layout>
        );
    }
    return (
        <Layout>
            <div className="bg-gray-50 py-8">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl font-bold mb-8 text-center">
                        Update Recipe: {form.name}
                    </h1>

                    <form
                        onSubmit={handleSubmit}
                        className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6"
                    >
                        {/* Section: Basic Info */}
                        <div className="mb-8">
                            <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-gray-200">
                                Basic Information
                            </h2>

                            <div className="mb-4">
                                <label className="block text-gray-700 font-medium mb-2">
                                    Recipe Name*
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    required
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-gray-700 font-medium mb-2">
                                    Description
                                </label>
                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleInputChange}
                                    rows={3}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-gray-700 font-medium mb-2">
                                    Recipe Image*
                                </label>
                                <div className="flex items-center">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                        id="image-upload"
                                    />
                                    <label
                                        htmlFor="image-upload"
                                        className="flex items-center px-4 py-2 bg-gray-200 rounded-lg cursor-pointer hover:bg-gray-300"
                                    >
                                        <FaUpload className="mr-2" /> Update
                                        Image
                                    </label>
                                    <span className="ml-4 text-sm text-gray-500">
                                        {form.image
                                            ? "Image selected"
                                            : "No image selected"}
                                    </span>
                                </div>
                                {form.image && (
                                    <div className="mt-3">
                                        <img
                                            src={form.image}
                                            alt="Recipe preview"
                                            className="w-40 h-40 object-cover rounded-lg border"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Section: Cooking Details */}
                        <div className="mb-8">
                            <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-gray-200">
                                Cooking Details
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Prep Time (minutes)*
                                    </label>
                                    <input
                                        type="number"
                                        name="prepTimeMinutes"
                                        value={form.prepTimeMinutes}
                                        onChange={handleInputChange}
                                        min="0"
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Cook Time (minutes)*
                                    </label>
                                    <input
                                        type="number"
                                        name="cookTimeMinutes"
                                        value={form.cookTimeMinutes}
                                        onChange={handleInputChange}
                                        min="0"
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Servings*
                                    </label>
                                    <input
                                        type="number"
                                        name="servings"
                                        value={form.servings}
                                        onChange={handleInputChange}
                                        min="1"
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Calories Per Serving*
                                    </label>
                                    <input
                                        type="number"
                                        name="caloriesPerServing"
                                        value={form.caloriesPerServing}
                                        onChange={handleInputChange}
                                        min="0"
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Difficulty*
                                    </label>
                                    <select
                                        name="difficulty"
                                        value={form.difficulty}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        required
                                    >
                                        <option value="easy">Easy</option>
                                        <option value="medium">Medium</option>
                                        <option value="hard">Hard</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Cuisine*
                                    </label>
                                    <select
                                        name="cuisine"
                                        value={form.cuisine}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        required
                                    >
                                        <option value="">Select Cuisine</option>
                                        <option value="italian">Italian</option>
                                        <option value="mexican">Mexican</option>
                                        <option value="american">
                                            American
                                        </option>
                                        <option value="asian">Asian</option>
                                        <option value="mediterranean">
                                            Mediterranean
                                        </option>
                                        <option value="indian">Indian</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Section: Ingredients */}
                        <div className="mb-8">
                            <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-gray-200">
                                Ingredients*
                            </h2>

                            <div className="mb-4">
                                {form.ingredients.map((ingredient, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center mb-2"
                                    >
                                        <input
                                            type="text"
                                            value={ingredient}
                                            onChange={(e) => {
                                                const newIngredients = [
                                                    ...form.ingredients,
                                                ];
                                                newIngredients[index] =
                                                    e.target.value;
                                                setForm((prev) => ({
                                                    ...prev,
                                                    ingredients: newIngredients,
                                                }));
                                            }}
                                            className="flex-grow px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                            placeholder="e.g. 2 cups of flour"
                                        />
                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeIngredient(index)
                                            }
                                            className="ml-2 p-2 text-red-500 hover:text-red-700"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <div className="flex items-center">
                                <input
                                    type="text"
                                    value={newIngredient}
                                    onChange={(e) =>
                                        setNewIngredient(e.target.value)
                                    }
                                    placeholder="Add new ingredient"
                                    className="flex-grow px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    onKeyPress={(e) => {
                                        if (e.key === "Enter") {
                                            e.preventDefault();
                                            addIngredient();
                                        }
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={addIngredient}
                                    className="ml-2 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                                >
                                    <FaPlus />
                                </button>
                            </div>
                        </div>

                        {/* Section: Instructions */}
                        <div className="mb-8">
                            <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-gray-200">
                                Instructions*
                            </h2>

                            <div className="mb-4">
                                {form.instructions.map((instruction, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start mb-3"
                                    >
                                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center mr-3 mt-1">
                                            {index + 1}
                                        </div>
                                        <div className="flex-grow">
                                            <textarea
                                                value={instruction}
                                                onChange={(e) => {
                                                    const newInstructions = [
                                                        ...form.instructions,
                                                    ];
                                                    newInstructions[index] =
                                                        e.target.value;
                                                    setForm((prev) => ({
                                                        ...prev,
                                                        instructions:
                                                            newInstructions,
                                                    }));
                                                }}
                                                rows={2}
                                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                                placeholder="Describe this step"
                                            />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeInstruction(index)
                                            }
                                            className="ml-2 p-2 text-red-500 hover:text-red-700 mt-1"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <div className="flex items-center">
                                <textarea
                                    value={newInstruction}
                                    onChange={(e) =>
                                        setNewInstruction(e.target.value)
                                    }
                                    placeholder="Add new instruction"
                                    rows={2}
                                    className="flex-grow px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                />
                                <button
                                    type="button"
                                    onClick={addInstruction}
                                    className="ml-2 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 self-start"
                                >
                                    <FaPlus />
                                </button>
                            </div>
                        </div>

                        {/* Section: Categories */}
                        <div className="mb-8">
                            <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-gray-200">
                                Categories
                            </h2>

                            <div className="mb-6">
                                <label className="block text-gray-700 font-medium mb-2">
                                    Meal Type*
                                </label>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {[
                                        "breakfast",
                                        "lunch",
                                        "dinner",
                                        "dessert",
                                        "snack",
                                        "beverage",
                                    ].map((type) => (
                                        <label
                                            key={type}
                                            className="flex items-center"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={form.mealType.includes(
                                                    type
                                                )}
                                                onChange={() =>
                                                    handleMealTypeChange(type)
                                                }
                                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded mr-2"
                                            />
                                            <span className="capitalize">
                                                {type}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className="block text-gray-700 font-medium mb-2">
                                    Tags
                                </label>
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {form.tags
                                        .filter((t) => t !== "")
                                        .map((tag, index) => (
                                            <span
                                                key={index}
                                                className="flex items-center bg-gray-100 px-3 py-1 rounded-full"
                                            >
                                                {tag}
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        removeTag(index)
                                                    }
                                                    className="ml-2 text-gray-500 hover:text-gray-700"
                                                >
                                                    &times;
                                                </button>
                                            </span>
                                        ))}
                                </div>
                                <div className="flex items-center">
                                    <input
                                        type="text"
                                        value={newTag}
                                        onChange={(e) =>
                                            setNewTag(e.target.value)
                                        }
                                        placeholder="Add a tag (e.g. vegan, gluten-free)"
                                        className="flex-grow px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        onKeyPress={(e) => {
                                            if (e.key === "Enter") {
                                                e.preventDefault();
                                                addTag();
                                            }
                                        }}
                                    />
                                    <button
                                        type="button"
                                        onClick={addTag}
                                        className="ml-2 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                                    >
                                        <FaPlus />
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="flex items-center">
                                    <input
                                        type="checkbox"
                                        name="isPublic"
                                        checked={form.isPublic}
                                        onChange={handleInputChange}
                                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded mr-2"
                                    />
                                    <span>Make this recipe public</span>
                                </label>
                                <p className="text-sm text-gray-500 mt-1 ml-6">
                                    Public recipes are visible to all users.
                                    Private recipes are only visible to you.
                                </p>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-between">
                            <button
                                type="button"
                                onClick={() => navigate("/my-recipes")}
                                className="px-6 py-3 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={updateRecipe.isPending}
                                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 flex items-center disabled:bg-indigo-400"
                            >
                                <FaSave className="mr-2" />
                                {updateRecipe.isPending
                                    ? "Updating Recipe..."
                                    : "Update Recipe"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}

export default UpdateRecipePage;
