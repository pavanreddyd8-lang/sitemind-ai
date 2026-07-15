import {
    Box,
    Typography
} from "@mui/material";

function EmptyState({
                        title,
                        description,
                        action
                    }) {

    return (

        <Box
            py={8}
            textAlign="center"
        >

            <Typography
                variant="h6"
                fontWeight={700}
            >
                {title}
            </Typography>

            <Typography
                color="text.secondary"
                mt={1}
                mb={3}
            >
                {description}
            </Typography>

            {action}

        </Box>

    );

}

export default EmptyState;