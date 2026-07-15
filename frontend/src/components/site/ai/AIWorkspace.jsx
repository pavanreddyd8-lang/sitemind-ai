import { Box } from "@mui/material";

import AnalyzeImage from "./AnalyzeImage";
import LatestAnalysis from "./LatestAnalysis";
import TimelineList from "../timeline/TimelineList";

function AIWorkspace({ siteId }) {

    return (

        <Box>

            <AnalyzeImage
                siteId={siteId}
            />

            <LatestAnalysis
                siteId={siteId}
            />

            <TimelineList
                siteId={siteId}
            />

        </Box>

    );

}

export default AIWorkspace;