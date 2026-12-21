import { useAuthenticateUser } from "../../hooks/authenticateUser";
import { Outlet, Navigate } from "react-router-dom";

export const AuthenticateUser = () => {

    const {
        data: isAuthenticate,
        isLoading,
        isError,
        error
    } = useAuthenticateUser();

    console.log(isAuthenticate, isLoading, isError, error)

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (isError || !isAuthenticate) {
        return <Outlet />
    }

    return <Navigate to="/movies" />
};