import { axiosInstances } from "../api/axiosInstaces";

export const createMovie = async (formData) => {
  const response = await axiosInstances.post("/movies/", formData);

  return response.data;
};
