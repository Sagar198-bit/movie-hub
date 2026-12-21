import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { logout } from "../service/logout.api";
import { showError, showSuccess } from "../../../admin/src/utils/toast";

export const useLogOut = () => {
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: logout,

        onSuccess: () => {
            queryClient.removeQueries({ queryKey: ["check-session"] });
            queryClient.removeQueries({ queryKey: ["movies"] });
            showSuccess("Logout Successfully");
            navigate("/login", { replace: true })
        },

        onError: (error) => {
            showError(
                error.response?.data?.message ||
                error.message ||
                "Logout Failed"
            );
        }
    });
};