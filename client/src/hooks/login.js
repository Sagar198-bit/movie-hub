import { useMutation, } from "@tanstack/react-query";
import { login } from "../service/register.api.js";
import { showError, showSuccess } from "../../../admin/src/utils/toast.js";

export const useRegister = () => {
  return useMutation({
    mutationFn: login,

    onSuccess: () => {
      showSuccess("Login successfully");
    },

    onError: (error) => {
      showError(error?.response?.data?.message || "Login failed");
    },
  });
};