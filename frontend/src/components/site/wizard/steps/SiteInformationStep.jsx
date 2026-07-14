import { Box } from "@mui/material";

import ConstructionTypeSection from "./site-information/ConstructionTypeSection";
import BasicInformationSection from "./site-information/BasicInformationSection";
import LocationSection from "./site-information/LocationSection";
import TimelineSection from "./site-information/TimelineSection";
import PlanningSection from "./site-information/PlanningSection";

function SiteInformationStep() {

    return (

        <Box>

            <ConstructionTypeSection />

            <BasicInformationSection />

            <LocationSection />

            <TimelineSection />

            <PlanningSection />

        </Box>

    );

}

export default SiteInformationStep;