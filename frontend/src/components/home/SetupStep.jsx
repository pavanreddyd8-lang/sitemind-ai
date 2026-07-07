import {
    Box,
    Stack,
    Typography
} from "@mui/material";

import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import RadioButtonUncheckedRoundedIcon from "@mui/icons-material/RadioButtonUncheckedRounded";

function SetupStep({
                       title,
                       description,
                       completed = false
                   }) {

    return (

        <Stack
            direction="row"
            spacing={2}
            alignItems="flex-start"
            sx={{
                mb: 3
            }}
        >

            <Box mt={0.5}>
                {completed ? (
                    <CheckCircleRoundedIcon color="success" />
                ) : (
                    <RadioButtonUncheckedRoundedIcon color="disabled" />
                )}
            </Box>

            <Box>

                <Typography
                    fontWeight={600}
                >
                    {title}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    {description}
                </Typography>

            </Box>

        </Stack>

    );

}

export default SetupStep;