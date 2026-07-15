import { useQuery } from "@tanstack/react-query";
import { getSite } from "../services/api/siteApi";

export function useSite(siteId) {

    return useQuery({

        queryKey: ["site", siteId],

        queryFn: () => getSite(siteId),

        enabled: !!siteId

    });

}