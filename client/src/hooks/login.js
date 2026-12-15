import { useMutation } from "@tanstack/react-query";
import { login } from "../service/login.api.js";
import { showSuccess, showError } from "../../../admin/src/utils/toast.js";
export const useLogin = () => {
  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      showSuccess("Login Succesfully")
    },
    onError: (error) => {
      showError("Login failed:",
        error.response?.data?.message || error.message,)
    },
  });
};