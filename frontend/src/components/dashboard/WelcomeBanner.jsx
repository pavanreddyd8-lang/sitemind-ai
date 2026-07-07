import { Box, Typography } from "@mui/material";

function WelcomeBanner() {

    return (

        <Box
            sx={{
                mb: 4
            }}
        >

            <Typography
                variant="h4"
                fontWeight={700}
            >
                👋 Welcome back, Pavan!
            </Typography>

            <Typography
                color="text.secondary"
                mt={1}
            >
                Let's build something amazing today.
            </Typography>

        </Box>

    );

}

export default WelcomeBanner;