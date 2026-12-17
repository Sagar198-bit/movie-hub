import { useAuthenticateUser } from "../../hooks/authenticateUser"

import { Navigate } from "react-router-dom"
export const ProtectedRoute = () => {
    const { data: isAuthenticate,
        isLoading,
        isError,
        error } = useAuthenticateUser()

    if (isError && error.response?.status === 401) {
        return <Navigate to="/login" replace state={{ from: location }} />
    }

}