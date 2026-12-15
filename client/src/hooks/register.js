import { useMutation } from "@tanstack/react-query";
import { register } from "../service/register.api.js";
import { showError, showSuccess } from "../../../admin/src/utils/toast.js";


export const useRegister = () => {
  return useMutation({
    mutationFn: register,
    onSuccess: (data) => {
      showSuccess("Register Succesfully")
    },
    onError: (error) => {
      showError("Register failed:",
        error.response?.data?.message || error.message,)
    },
  });
};
