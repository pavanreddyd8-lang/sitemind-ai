import { CircularProgress, Box } from "@mui/material";
import { useState } from "react";

import { useSiteCameras } from "../../../hooks/useSiteCameras";

import CameraToolbar from "./CameraToolbar";
import CameraGrid from "./CameraGrid";
import CameraEmptyState from "./CameraEmptyState";

function CameraInventory({ siteId }) {

    const [search, setSearch] = useState("");

    const {
        data: cameras = [],
        isLoading
    } = useSiteCameras(siteId);

    if (isLoading) {

        return (

            <Box
                display="flex"
                justifyContent="center"
                mt={5}
            >

                <CircularProgress />

            </Box>

        );

    }

    const filteredCameras = cameras.filter(camera =>
        camera.displayName
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (

        <>

            <CameraToolbar
                search={search}
                onSearchChange={setSearch}
                siteId={siteId}
            />

            {filteredCameras.length === 0 ? (

                <CameraEmptyState />

            ) : (

                <CameraGrid
                    cameras={filteredCameras}
                />

            )}

        </>

    );

}

export default CameraInventory;