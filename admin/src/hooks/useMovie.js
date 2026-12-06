import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createMovie } from "../service/movieService.js";
import { showError , showSuccess } from "../utils/toast.js";
export const useCreateMovie = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createMovie,
    onSuccess: () => {
      showSuccess("Movie uploaded successfully");
      queryClient.invalidateQueries({ queryKey: ["movies"] });
    },
    onError: (error) => {
      showError(
        "Upload failed",
        error.response?.data?.message || error.message,
      );
    },
  });
};
