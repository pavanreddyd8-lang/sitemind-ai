import EventIcon from "@mui/icons-material/Event";
import { Typography, Stack } from "@mui/material";
import { useFormContext } from "react-hook-form";

import SummaryCard from "../../../../ui/SummaryCard";
import SummaryItem from "../../../../ui/SummaryItem";
import { formatDate } from "../../../../../utils/formatters";

function ReviewTimelineCard() {

    const { watch } = useFormContext();

    return (

        <SummaryCard
            title="Timeline"
            icon={<EventIcon color="primary" />}
        >

            <Stack spacing={1}>

                <SummaryItem
                    label="Start Date"
                    value={formatDate(
                        watch("startDate")
                    )}
                />

                <SummaryItem
                    label="Expected Completion"
                    value={formatDate(
                        watch("expectedCompletionDate")
                    )}
                />

            </Stack>

        </SummaryCard>

    );

}

export default ReviewTimelineCard;