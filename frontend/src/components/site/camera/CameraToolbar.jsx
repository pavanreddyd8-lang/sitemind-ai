import {
    Box,
    Button,
    Stack,
    TextField,
    Typography
} from "@mui/material";

import { useState } from "react";

import AddCameraDialog from "./AddCameraDialog";

function CameraToolbar({

                           search,

                           onSearchChange,

                           siteId

                       }) {

    const [open, setOpen] = useState(false);

    return (

        <>

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={4}
            >

                <Box>

                    <Typography
                        variant="h5"
                        fontWeight={700}
                    >

                        Cameras

                    </Typography>

                    <Typography
                        color="text.secondary"
                    >

                        Manage all construction site cameras.

                    </Typography>

                </Box>

                <Stack
                    direction="row"
                    spacing={2}
                >

                    <TextField
                        size="small"
                        placeholder="Search Camera..."
                        value={search}
                        onChange={(e) =>
                            onSearchChange(e.target.value)
                        }
                    />

                    <Button
                        variant="contained"
                        onClick={() => setOpen(true)}
                    >

                        + Add Camera

                    </Button>

                </Stack>

            </Stack>

            <AddCameraDialog

                open={open}

                onClose={() => setOpen(false)}

                siteId={siteId}

            />

        </>

    );

}

export default CameraToolbar;