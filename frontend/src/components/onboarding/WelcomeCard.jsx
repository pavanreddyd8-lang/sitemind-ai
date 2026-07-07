import { Box, Typography } from "@mui/material";

function WelcomeCard() {
    return (
        <Box mb={5}>
            <Typography
                variant="h3"
                fontWeight={700}
            >
                👋 Welcome to SiteMind AI
            </Typography>

            <Typography
                color="text.secondary"
                mt={2}
                fontSize={18}
            >
                Let's get your first site ready.
            </Typography>
        </Box>
    );
}

export default WelcomeCard;