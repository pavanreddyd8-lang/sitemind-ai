import { Box } from "@mui/material";
import { useFormContext } from "react-hook-form";

import DocumentUploadSection from "./site-setup/DocumentUploadSection";
import CctvSetupSection from "./site-setup/CctvSetupSection";
import CameraPlanningSection from "./site-setup/CameraPlanningSection";
import SafetySection from "./site-setup/SafetySection";

function SiteSetupStep() {

    const { watch } = useFormContext();

    const cctvOption = watch("cctvOption");

    return (

        <Box>

            <DocumentUploadSection />

            <CctvSetupSection />

            {cctvOption === "PLAN" && (

                <CameraPlanningSection />

            )}
            <SafetySection />

        </Box>

    );

}

export default SiteSetupStep;