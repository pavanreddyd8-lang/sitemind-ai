import { Typography } from "@mui/material";

function ReviewStep() {

    return (

        <>
            <Typography
                variant="h5"
                fontWeight={700}
                gutterBottom
            >
                Review
            </Typography>

            <Typography color="text.secondary">
                Review everything before creating the construction site.
            </Typography>
        </>

    );

}

export default ReviewStep;