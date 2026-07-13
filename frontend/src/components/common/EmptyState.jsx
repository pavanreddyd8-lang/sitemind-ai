import {
    Box,
    Button,
    Typography
} from "@mui/material";

export default function EmptyState({

                                       title,

                                       description,

                                       buttonText,

                                       onClick

                                   }) {

    return (

        <Box
            sx={{
                textAlign: "center",
                py: 10
            }}
        >

            <Typography variant="h5">

                {title}

            </Typography>

            <Typography
                color="text.secondary"
                sx={{ mt: 2 }}
            >

                {description}

            </Typography>

            <Button
                variant="contained"
                sx={{ mt: 4 }}
                onClick={onClick}
            >

                {buttonText}

            </Button>

        </Box>

    );

}