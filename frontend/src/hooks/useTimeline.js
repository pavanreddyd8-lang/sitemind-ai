import { useQuery } from "@tanstack/react-query";
import { getTimeline } from "../services/api/timelineApi";

export function useTimeline(siteId) {

    return useQuery({

        queryKey: ["timeline", siteId],

        queryFn: () => getTimeline(siteId),

        enabled: !!siteId

    });

}