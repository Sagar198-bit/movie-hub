import { useAuthenticateUser } from "../../hooks/authenticateUser";
import { Outlet, Navigate } from "react-router-dom";

export const ProtectedRoute = () => {

    const {
        data: isAuthenticate,
        isLoading,
        isError,
        error
    } = useAuthenticateUser();

    // console.log("Authenticate: ", isAuthenticate)
    // 1. Wait until API request completes

    if (isLoading) {
        return <div>Loading...</div>;
    }

    // 2. If user is not authenticated
    if (isError && error.response?.status === 401) {
        return <Navigate to="/login" replace />;
    }

    // 3. If user is authenticated
    if (isAuthenticate) {
        return <Outlet />;
    }

    // 4. Otherwise redirect to login
    return <Navigate to="/login" replace />;
};