import { Box } from "@mui/material";

import AnalyzeImage from "./AnalyzeImage";
import LatestAnalysis from "./LatestAnalysis";

function AIWorkspace({ siteId }) {

    return (

        <Box>

            <AnalyzeImage
                siteId={siteId}
            />

            <LatestAnalysis
                siteId={siteId}
            />

        </Box>

    );

}

export default AIWorkspace;