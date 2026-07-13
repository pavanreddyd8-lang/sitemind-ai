import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createSite } from "../services/api/siteApi";

export function useCreateSite() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: createSite,

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ["sites"]
            });

        }

    });

}