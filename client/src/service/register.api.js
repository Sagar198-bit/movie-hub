import { axiosInstances } from "../api/axiosInstance.js";

export const register = async ({ name, email, password }) => {
  const res = await axiosInstances.post("/register", {
    name,
    email,
    password,
  });

  console.log("Response: ", res)
  return res.data;
};
