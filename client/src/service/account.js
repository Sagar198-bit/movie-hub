import { axiosInstances } from "../api/axiosInstance"

export const account = async () => {
    const result = await axiosInstances.get("/account")

    return result.data
}