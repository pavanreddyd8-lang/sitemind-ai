import { Box, Typography } from "@mui/material";

import ReviewSiteCard from "./review/ReviewSiteCard";
import ReviewLocationCard from "./review/ReviewLocationCard";
import ReviewTimelineCard from "./review/ReviewTimelineCard";
import ReviewDocumentsCard from "./review/ReviewDocumentsCard";
import ReviewCameraCard from "./review/ReviewCameraCard";
import ReviewSafetyCard from "./review/ReviewSafetyCard";

function ReviewStep() {

    return (

        <Box>

            <Typography
                variant="h4"
                fontWeight={700}
                mb={1}
            >
                Review & Create
            </Typography>

            <Typography
                color="text.secondary"
                mb={4}
            >
                Verify all information before creating your construction site.
            </Typography>

            <ReviewSiteCard />

            <ReviewLocationCard />

            <ReviewTimelineCard />

            <ReviewDocumentsCard />

            <ReviewCameraCard />

            <ReviewSafetyCard />

        </Box>

    );

}

export default ReviewStep;