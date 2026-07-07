import { Box, Typography } from "@mui/material";

function WelcomeCard() {
    return (
        <Box mb={4}>
            <Typography
                variant="h4"
                fontWeight={700}
            >
                👋 Welcome, Pavan
            </Typography>

            <Typography
                variant="body1"
                color="text.secondary"
                mt={1}
            >
                Let's get your first construction site ready.
            </Typography>
        </Box>
    );
}

export default WelcomeCard;