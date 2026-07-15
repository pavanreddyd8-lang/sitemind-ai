import Grid from "@mui/material/Grid";

import CameraCard from "./CameraCard";

function CameraGrid({

                        cameras

                    }) {

    return (

        <Grid
            container
            spacing={3}
        >

            {cameras.map(camera => (

                <Grid
                    item
                    xs={12}
                    md={4}
                    key={camera.id}
                >

                    <CameraCard
                        camera={camera}
                    />

                </Grid>

            ))}

        </Grid>

    );

}

export default CameraGrid;