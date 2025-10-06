export interface Recipe {
    _id?: string;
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
    tags: string[];
    isPublic: boolean;
    rating: number;
    userId: string;
}
