import VideocamIcon from "@mui/icons-material/Videocam";
import { useFormContext } from "react-hook-form";

import SummaryCard from "../../../../ui/SummaryCard";
import SummaryItem from "../../../../ui/SummaryItem";
import { formatCctvOption } from "../../../../../utils/formatters";

function ReviewCameraCard() {

    const { watch } = useFormContext();

    const option = watch("cctvOption");
    const cameraPlans = watch("cameraPlans") || [];

    return (

        <SummaryCard
            title="CCTV"
            icon={<VideocamIcon color="primary" />}
        >

            <SummaryItem
                label="Configuration"
                value={formatCctvOption(option)}
            />

            {option === "PLAN" && (

                <SummaryItem
                    label="Camera Locations"
                    value={`${cameraPlans.length} Planned`}
                />

            )}

        </SummaryCard>

    );

}

export default ReviewCameraCard;