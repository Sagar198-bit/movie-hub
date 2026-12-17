import { useQuery } from "@tanstack/react-query";
import { authenticateUser } from "../service/authenticUser.api";

export const useAuthenticateUser = () => {
    return useQuery({
        queryKey: ["check-session"],
        queryFn: authenticateUser,
        retry: false,
        refetchOnWindowFocus: false
    });
}