import { useQuery } from "@tanstack/react-query";
import { getMySites } from "../services/api/siteApi";

export function useSites() {

    return useQuery({

        queryKey: ["sites"],

        queryFn: getMySites,

        staleTime: 60000

    });

}