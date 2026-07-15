import DescriptionIcon from "@mui/icons-material/Description";
import { Chip, Stack } from "@mui/material";
import { useFormContext } from "react-hook-form";

import SummaryCard from "../../../../ui/SummaryCard";

function ReviewDocumentsCard() {

    const { watch } = useFormContext();

    const documents = watch("documents");

    return (

        <SummaryCard
            title="Documents"
            icon={<DescriptionIcon color="primary" />}
        >

            <Stack spacing={2}>

                <Chip
                    color={documents?.siteLayout ? "success" : "default"}
                    label={
                        documents?.siteLayout
                            ? "✔ Site Layout Uploaded"
                            : "No Site Layout"
                    }
                />

                <Chip
                    color={documents?.blueprint ? "success" : "default"}
                    label={
                        documents?.blueprint
                            ? "✔ Blueprint Uploaded"
                            : "No Blueprint"
                    }
                />

                <Chip
                    color={
                        documents?.siteImages?.length
                            ? "success"
                            : "default"
                    }
                    label={
                        documents?.siteImages?.length
                            ? `${documents.siteImages.length} Image(s)`
                            : "No Images"
                    }
                />

            </Stack>

        </SummaryCard>

    );

}

export default ReviewDocumentsCard;