import { userAuthenticateInstaces } from "../api/axiosInstance"

export const authenticateUser = async () => {
    const result = await userAuthenticateInstaces.get("/check-session")
    return result.data
}