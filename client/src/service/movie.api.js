import axios from "axios";

const apiBaseUrl = new URL(
  import.meta.env.VITE_BASE_URL_AUTHENTICATE_USER,
).origin;

export const getAllMovies = async () => {
  const response = await axios.get(`${apiBaseUrl}/api/movies`, {
    withCredentials: true,
  });

  return response.data.data.result;
};
