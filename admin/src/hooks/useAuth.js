import { useMutation } from "@tanstack/react-query"
import { loginUser } from "../service/authService"
export const useLogin = () => {
    useMutation({
        mutationFn: loginUser,
        onSuccess: (data) => {
            console.log("Login successful:", data);
        },
        onError: (error) => {
            console.log(
                "Login failed:",
                error.response?.data?.message || error.message
            );
        },
    })
}