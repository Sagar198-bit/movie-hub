import axiosInstances from "../api/axiosInstance";

export const authenticateUser = async () => {
    const result = await axiosInstances.get("/me")
    return result.data
}