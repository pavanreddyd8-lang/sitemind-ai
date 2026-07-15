import {
    Box,
    Chip,
    Paper,
    Stack,
    Typography
} from "@mui/material";

import ConstructionIcon from "@mui/icons-material/Construction";
import {KeyValue, StatusChip} from "../../ui/index.js";

function OverviewHeader({
                            site
                        }) {

    return (

        <Paper
            elevation={0}
            sx={{
                p: 4,
                mb: 4,
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider"
            }}
        >

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >

                <Box>

                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >
                        {site.siteName}
                    </Typography>

                    <Stack
                        direction="row"
                        spacing={4}
                        mt={2}
                    >

                        <KeyValue
                            label="Site Type"
                            value={site.siteType}
                        />

                        <KeyValue
                            label="Construction"
                            value={site.constructionType}
                        />

                    </Stack>

                </Box>

                <StatusChip
                    icon={<ConstructionIcon />}
                    label={site.status}
                    color="success"
                />

            </Stack>

        </Paper>

    );

}

export default OverviewHeader;