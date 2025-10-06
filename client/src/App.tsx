import { BrowserRouter, Routes, Route } from "react-router";
import StartPage from "./pages/StartPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import MyRecipesPage from "./pages/MyRecipesPage";
import SavedRecipesPage from "./pages/SavedRecipesPage";
import RecipePage from "./pages/RecipePage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./contexts/AuthContext";
import PrivateRoute from "./components/PrivateRoute";
import PublicRoute from "./components/PublicRoute";
import NewRecipePage from "./pages/NewRecipePage";
import UpdateRecipePage from "./pages/UpdateRecipePage";

function App() {
    const queryClient = new QueryClient();
    return (
        <BrowserRouter>
            <QueryClientProvider client={queryClient}>
                <AuthProvider>
                    <Routes>
                        <Route element={<PublicRoute />}>
                            <Route path="/" element={<StartPage />} />
                            <Route
                                path="/register"
                                element={<RegisterPage />}
                            />
                            <Route path="/login" element={<LoginPage />} />
                        </Route>

                        <Route path="/recipe/:id" element={<RecipePage />} />

                        <Route element={<PrivateRoute />}>
                            <Route path="/home" element={<HomePage />} />
                            <Route
                                path="/my-recipes"
                                element={<MyRecipesPage />}
                            />
                            <Route
                                path="/saved-recipes"
                                element={<SavedRecipesPage />}
                            />
                            <Route
                                path="/new-recipe"
                                element={<NewRecipePage />}
                            />
                            <Route
                                path="/update-recipe/:id"
                                element={<UpdateRecipePage />}
                            />
                        </Route>
                    </Routes>
                </AuthProvider>
            </QueryClientProvider>
        </BrowserRouter>
    );
}

export default App;
