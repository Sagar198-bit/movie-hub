import { useQuery } from "@tanstack/react-query"

import { getMovieById } from "../service/movie.api"
export const useGetMovieById = (id) => {
    return useQuery({
        queryKey: ["movies", id],
        queryFn: () => getMovieById(id),
        enabled: !!id,
    })
}