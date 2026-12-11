import { axiosInstances } from "../api/axiosInstaces";

export const createMovie = async (formData) => {
  const response = await axiosInstances.post("/admin/movies", formData);

  console.log("Response: ", response)
  return response.data;
};
