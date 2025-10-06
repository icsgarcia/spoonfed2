import type { ReactNode } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Navigate, Outlet } from "react-router";

function PrivateRoute({ children }: { children?: ReactNode }) {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <Navigate to="/login" state={{ from: location.pathname }} replace />
        );
    }
    return children ? <>{children}</> : <Outlet />;
}

export default PrivateRoute;
