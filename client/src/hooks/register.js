import { useMutation, } from "@tanstack/react-query";
import { register } from "../service/register.api.js";
import { showError, showSuccess } from "../../../admin/src/utils/toast.js";

export const useRegister = () => {
  return useMutation({
    mutationFn: register,

    onSuccess: () => {
      showSuccess("Registered successfully");
    },

    onError: (error) => {
      showError(error?.response?.data?.message || "Registration failed");
    },
  });
};
