import {axiosInstances} from "../api/axiosInstance.js";

export const login = async ({ email, password }) => {
  const res = await axiosInstances.post("/login", {
    email,
    password,
  });

  return res.data;
};
