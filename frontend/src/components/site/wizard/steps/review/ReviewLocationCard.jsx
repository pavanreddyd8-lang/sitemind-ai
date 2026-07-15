import PlaceIcon from "@mui/icons-material/Place";
import { Typography, Stack } from "@mui/material";
import { useFormContext } from "react-hook-form";

import SummaryCard from "../../../../ui/SummaryCard";
import SummaryItem from "../../../../ui/SummaryItem.jsx";

function ReviewLocationCard() {

    const { watch } = useFormContext();

    return (

        <SummaryCard
            title="Location"
            icon={<PlaceIcon color="primary" />}
        >

            <Stack spacing={1}>

                <SummaryItem
                    label="Address"
                    value={watch("address")}
                />

                <SummaryItem
                    label="City"
                    value={watch("city")}
                />

                <SummaryItem
                    label="State"
                    value={watch("state")}
                />

                <SummaryItem
                    label="Country"
                    value={watch("country")}
                />

            </Stack>

        </SummaryCard>

    );

}

export default ReviewLocationCard;