import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCamera } from "../services/api/cameraApi";

export function useUpdateCamera() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: ({ cameraId, request }) =>
            updateCamera(cameraId, request),

        onSuccess: (_, variables) => {

            queryClient.invalidateQueries({
                queryKey: ["camera", variables.cameraId]
            });

            queryClient.invalidateQueries({
                queryKey: ["site-cameras"]
            });

        }

    });

}