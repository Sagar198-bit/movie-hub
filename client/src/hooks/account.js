import { useQuery } from "@tanstack/react-query"
import { account } from "../service/account"
export const useAccount = () => {
    return useQuery({
        queryKey: ["account"],
        queryFn: account,
        retry: 1,
        staleTime: 5 * 60 * 1000,
    })
}