import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import { Chip, Stack } from "@mui/material";
import { useFormContext } from "react-hook-form";

import SummaryCard from "../../../../ui/SummaryCard";

const LABELS = {
    helmet: "Helmet",
    vest: "Safety Vest",
    shoes: "Safety Shoes",
    gloves: "Gloves",
    restrictedZones: "Restricted Zones",
    visitorRegistration: "Visitor Registration",
    fireExtinguishers: "Fire Extinguishers",
    firstAid: "First Aid"
};

function ReviewSafetyCard() {

    const { watch } = useFormContext();

    const safety = watch("safety") || {};

    const enabled = Object.entries(safety).filter(([, value]) => value);

    return (

        <SummaryCard
            title="Safety"
            icon={<HealthAndSafetyIcon color="primary" />}
        >

            <Stack
                direction="row"
                spacing={1}
                flexWrap="wrap"
                useFlexGap
            >

                {enabled.length === 0 ? (

                    <Chip label="No Safety Rules" />

                ) : (

                    enabled.map(([key]) => (

                        <Chip
                            key={key}
                            color="success"
                            label={LABELS[key]}
                        />

                    ))

                )}

            </Stack>

        </SummaryCard>

    );

}

export default ReviewSafetyCard;