import { Box, LinearProgress, Typography } from "@mui/material";

function SetupProgress({ completed = 1, total = 4 }) {

    const progress = (completed / total) * 100;

    return (
        <Box mt={4} mb={4}>
            <Typography
                variant="h6"
                fontWeight={600}
                gutterBottom
            >
                Let's Get Started
            </Typography>

            <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                    height: 10,
                    borderRadius: 5,
                    mb: 1
                }}
            />

            <Typography
                variant="body2"
                color="text.secondary"
            >
                {completed} of {total} setup steps completed
            </Typography>
        </Box>
    );
}

export default SetupProgress;