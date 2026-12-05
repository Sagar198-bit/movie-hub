import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../service/authService";
import { showError, showSuccess } from "../utils/toast";
import { useNavigate } from "react-router-dom";

export const useLogin = () => {

  const navigate = useNavigate()
  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      showSuccess("Login Succesfully")
      navigate("/admin/movies/new")
    },
    onError: (error) => {
      showError("Login failed:",
        error.response?.data?.message || error.message,)
    },
  });
};
