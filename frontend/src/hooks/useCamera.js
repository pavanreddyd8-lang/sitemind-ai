import { useQuery } from "@tanstack/react-query";
import { getCamera } from "../services/api/cameraApi";

export function useCamera(cameraId) {

    return useQuery({

        queryKey: ["camera", cameraId],

        queryFn: () => getCamera(cameraId),

        enabled: !!cameraId

    });

}