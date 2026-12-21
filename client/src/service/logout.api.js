import { axiosInstances } from "../api/axiosInstance"
export const logout = async () => {
    const result = await axiosInstances.post("/logout")
    return result
}