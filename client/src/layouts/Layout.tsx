import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import {
    FaUser,
    FaBars,
    FaTimes,
    FaHome,
    FaList,
    FaBookmark,
    FaGithub,
    FaTwitter,
    FaInstagram,
} from "react-icons/fa";
import { useAuth } from "../contexts/AuthContext";

function Layout({ children }: { children: ReactNode }) {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
        </div>
    );
}

function Header() {
    const { logout } = useAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };
    return (
        <header className="bg-white shadow-md sticky top-0 z-10">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <Link
                        to="/home"
                        className="text-2xl font-bold text-indigo-600"
                    >
                        Spoonfed
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-6">
                        <Link
                            to="/home"
                            className="text-gray-700 hover:text-indigo-600 font-medium"
                        >
                            Home
                        </Link>
                        <Link
                            to="/my-recipes"
                            className="text-gray-700 hover:text-indigo-600 font-medium"
                        >
                            My Recipes
                        </Link>
                        <Link
                            to="/saved-recipes"
                            className="text-gray-700 hover:text-indigo-600 font-medium"
                        >
                            Saved Recipes
                        </Link>

                        {/* User dropdown */}
                        <div className="relative group">
                            <button className="flex items-center space-x-1 text-gray-700 hover:text-indigo-600 focus:outline-none">
                                <FaUser />
                                <span className="font-medium">My Account</span>
                            </button>
                            <div className="absolute right-0 w-48 mt-2 bg-white rounded-md shadow-lg overflow-hidden z-20 hidden group-hover:block">
                                <div className="py-1">
                                    <Link
                                        to="/profile"
                                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                    >
                                        Profile
                                    </Link>
                                    <Link
                                        to="/settings"
                                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                    >
                                        Settings
                                    </Link>
                                    <button
                                        onClick={logout}
                                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </div>
                        </div>
                    </nav>

                    {/* Mobile menu button */}
                    <button
                        className="md:hidden text-gray-700 focus:outline-none"
                        onClick={toggleMobileMenu}
                        aria-label="Toggle navigation menu"
                    >
                        {mobileMenuOpen ? (
                            <FaTimes size={24} />
                        ) : (
                            <FaBars size={24} />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
                <nav className="md:hidden bg-white border-t border-gray-200 p-4">
                    <div className="flex flex-col space-y-4">
                        <Link
                            to="/"
                            className="text-gray-700 hover:text-indigo-600 font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            to="/my-recipes"
                            className="text-gray-700 hover:text-indigo-600 font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            My Recipes
                        </Link>
                        <Link
                            to="/saved-recipes"
                            className="text-gray-700 hover:text-indigo-600 font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Saved Recipes
                        </Link>
                        <Link
                            to="/profile"
                            className="text-gray-700 hover:text-indigo-600 font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Profile
                        </Link>
                        <Link
                            to="/settings"
                            className="text-gray-700 hover:text-indigo-600 font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Settings
                        </Link>
                        <button
                            onClick={() => {
                                logout();
                                setMobileMenuOpen(false);
                            }}
                            className="text-left text-red-600 hover:text-red-700 font-medium"
                        >
                            Logout
                        </button>
                    </div>
                </nav>
            )}
        </header>
    );
}

function Footer() {
    return (
        <footer className="bg-gray-100 mt-auto">
            <div className="container mx-auto px-4">
                {/* Main footer content */}
                <div className="py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Column 1: About */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-800 mb-4">
                            Spoonfed
                        </h3>
                        <p className="text-gray-600 mb-4">
                            Your personal recipe collection and meal planning
                            assistant. Discover, save, and create delicious
                            recipes.
                        </p>
                        <div className="flex space-x-4">
                            <a
                                href="#"
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <FaTwitter size={20} />
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <FaInstagram size={20} />
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <FaGithub size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-800 mb-4">
                            Quick Links
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/home"
                                    className="text-gray-600 hover:text-indigo-600 flex items-center"
                                >
                                    <FaHome className="mr-2" /> Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/my-recipes"
                                    className="text-gray-600 hover:text-indigo-600 flex items-center"
                                >
                                    <FaList className="mr-2" /> My Recipes
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/saved-recipes"
                                    className="text-gray-600 hover:text-indigo-600 flex items-center"
                                >
                                    <FaBookmark className="mr-2" /> Saved
                                    Recipes
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Help & Support */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-800 mb-4">
                            Help & Support
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/faq"
                                    className="text-gray-600 hover:text-indigo-600"
                                >
                                    FAQ
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/contact"
                                    className="text-gray-600 hover:text-indigo-600"
                                >
                                    Contact Us
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/privacy"
                                    className="text-gray-600 hover:text-indigo-600"
                                >
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/terms"
                                    className="text-gray-600 hover:text-indigo-600"
                                >
                                    Terms of Service
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright bar */}
                <div className="border-t border-gray-200 py-4 text-center text-sm text-gray-500">
                    <p>
                        © {new Date().getFullYear()} Spoonfed. All rights
                        reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Layout;
