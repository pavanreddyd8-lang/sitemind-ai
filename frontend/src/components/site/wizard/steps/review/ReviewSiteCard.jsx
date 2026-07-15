import ConstructionIcon from "@mui/icons-material/Construction";
import { Typography, Stack } from "@mui/material";
import { useFormContext } from "react-hook-form";

import SummaryCard from "../../../../ui/SummaryCard";
import SummaryItem from "../../../../ui/SummaryItem";
import {
    formatConstructionType,
    formatSiteType
} from "../../../../../utils/formatters";

function ReviewSiteCard() {

    const { watch } = useFormContext();

    return (

        <SummaryCard
            title="Site Information"
            icon={<ConstructionIcon color="primary" />}
        >

            <Stack spacing={1}>

                <SummaryItem
                    label="Site Name"
                    value={watch("siteName")}
                />

                <SummaryItem
                    label="Client Name"
                    value={watch("clientName")}
                />

                <SummaryItem
                    label="Site Type"
                    value={formatSiteType(watch("siteType"))}
                />

                <SummaryItem
                    label="Construction Type"
                    value={formatConstructionType(
                        watch("constructionType")
                    )}
                />

            </Stack>

        </SummaryCard>

    );

}

export default ReviewSiteCard;