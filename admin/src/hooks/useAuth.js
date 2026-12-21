import { useMutation } from "@tanstack/react-query";
import { loginUser, logoutUser } from "../service/authService";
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

export const useLogout = () => {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: logoutUser,
    onSuccess: (data) => {
      showSuccess("Logout Succesfully")
      navigate("/")
    },
    onError: (error) => {
      showError("Logout failed:",
        error.response?.data?.message || error.message,)
    },
  })
}

