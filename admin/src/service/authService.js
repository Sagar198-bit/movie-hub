import { axiosInstances } from "../api/axiosInstaces";

export const loginUser = async ({ email, password }) => {
  const response = await axiosInstances.post("/admin/auth/login", {
    email,
    password,
  });

  return response.data;
};

export const logoutUser = async () => {
  const response = await axiosInstances.post("/auth/admin/logout");
  return response.data;
};
