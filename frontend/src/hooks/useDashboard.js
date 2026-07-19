import { useQuery } from "@tanstack/react-query";

import { getDashboard } from "../services/api/dashboardApi";

export function useDashboard(siteId) {

    return useQuery({

        queryKey: ["dashboard", siteId],

        queryFn: () => getDashboard(siteId),

        enabled: !!siteId

    });

}