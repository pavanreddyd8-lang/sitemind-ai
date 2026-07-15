import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCamera } from "../services/api/cameraApi";

export function useCreateCamera(siteId) {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: (camera) =>
            createCamera({
                siteId,
                camera
            }),

        onSuccess: () => {

            queryClient.invalidateQueries({

                queryKey: ["site-cameras", siteId]

            });

        }

    });

}