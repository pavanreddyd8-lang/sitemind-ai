import { Box, LinearProgress, Typography } from "@mui/material";

function ProgressTracker() {

    const progress = 25;

    return (
        <Box mb={5}>
            <Typography
                fontWeight={600}
                mb={1}
            >
                Setup Progress
            </Typography>

            <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                    height: 10,
                    borderRadius: 10
                }}
            />

            <Typography
                variant="body2"
                color="text.secondary"
                mt={1}
            >
                {progress}% Complete
            </Typography>
        </Box>
    );
}

export default ProgressTracker;