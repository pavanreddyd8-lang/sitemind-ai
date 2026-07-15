import { Box, Typography } from "@mui/material";

function SummaryItem({
                         label,
                         value
                     }) {

    return (

        <Box mb={2}>

            <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                    display: "block",
                    textTransform: "uppercase",
                    letterSpacing: 0.5
                }}
            >
                {label}
            </Typography>

            <Typography
                variant="body1"
                fontWeight={600}
            >
                {value || "-"}
            </Typography>

        </Box>

    );

}

export default SummaryItem;