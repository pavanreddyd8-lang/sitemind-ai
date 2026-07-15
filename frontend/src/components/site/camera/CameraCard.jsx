import {
    Card,
    CardContent,
    Chip,
    Stack,
    Typography
} from "@mui/material";

function CameraCard({ camera }) {

    return (

        <Card>

            <CardContent>

                <Stack spacing={1}>

                    <Typography
                        variant="h6"
                        fontWeight={700}
                    >
                        {camera.displayName}
                    </Typography>

                    <Typography
                        color="text.secondary"
                    >
                        {camera.cameraCode}
                    </Typography>

                    <Typography>

                        {camera.cameraType}

                    </Typography>

                    <Typography>

                        {camera.zone}

                    </Typography>

                    <Chip
                        label={camera.status}
                        color="primary"
                        size="small"
                        sx={{ width: "fit-content" }}
                    />

                </Stack>

            </CardContent>

        </Card>

    );

}

export default CameraCard;