import type { ReactNode } from "react";
import { Link } from "react-router";

function StartPageLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
        </div>
    );
}

const Header = () => {
    return (
        <header className="bg-white shadow-md">
            <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center">
                <div className="text-2xl font-bold text-indigo-600 mb-4 md:mb-0">
                    <Link to="/">Spoonfed</Link>
                </div>

                <div className="flex space-x-4">
                    <Link
                        to="/login"
                        className="px-4 py-2 text-indigo-600 hover:text-indigo-800 rounded-md transition-colors"
                    >
                        Login
                    </Link>
                    <Link
                        to="/register"
                        className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
                    >
                        Register
                    </Link>
                </div>
            </div>
        </header>
    );
};

const Footer = () => {
    return (
        <footer className="bg-gray-100 mt-auto py-8">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <p className="text-gray-600">
                            © 2025 Spoonfed. All rights reserved.
                        </p>
                    </div>

                    <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-4 items-center">
                        <a
                            href="#"
                            className="text-gray-600 hover:text-indigo-600 transition-colors"
                        >
                            Privacy Policy
                        </a>
                        <a
                            href="#"
                            className="text-gray-600 hover:text-indigo-600 transition-colors"
                        >
                            Terms of Service
                        </a>
                        <a
                            href="#"
                            className="text-gray-600 hover:text-indigo-600 transition-colors"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default StartPageLayout;
