import { useQuery } from "@tanstack/react-query";
import { getSiteCameras } from "../services/api/cameraApi";

export function useSiteCameras(siteId) {

    return useQuery({

        queryKey: ["site-cameras", siteId],

        queryFn: () => getSiteCameras(siteId),

        enabled: !!siteId

    });

}