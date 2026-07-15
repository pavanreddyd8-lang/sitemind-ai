import {
    Card,
    CardContent,
    Typography,
    Grid,
    Chip,
    LinearProgress,
    Box,
    Alert
} from "@mui/material";

import { useTimeline } from "../../../hooks/useTimeline";

function LatestAnalysis({ siteId }) {

    const {

        data = [],

        isLoading

    } = useTimeline(siteId);

    if (isLoading) {

        return null;

    }

    if (data.length === 0) {

        return (

            <Alert
                severity="info"
                sx={{ mb: 3 }}
            >

                No AI analysis available for this site.

            </Alert>

        );

    }

    const latest = data[data.length - 1];

    return (

        <Card sx={{ mb: 3 }}>

            <CardContent>

                <Typography
                    variant="h6"
                    gutterBottom
                >

                    Latest AI Analysis

                </Typography>

                <Grid
                    container
                    spacing={3}
                >

                    <Grid item xs={12} md={6}>

                        <Typography
                            variant="subtitle2"
                        >
                            Current Stage
                        </Typography>

                        <Typography
                            variant="h6"
                            gutterBottom
                        >
                            {latest.stage}
                        </Typography>

                        <Typography
                            variant="subtitle2"
                        >
                            Current Activity
                        </Typography>

                        <Typography gutterBottom>

                            {latest.activity}

                        </Typography>

                        <Typography
                            variant="subtitle2"
                        >
                            Workers
                        </Typography>

                        <Typography>

                            {latest.workers}

                        </Typography>

                    </Grid>

                    <Grid item xs={12} md={6}>

                        <Typography
                            variant="subtitle2"
                        >

                            Overall Progress

                        </Typography>

                        <Box sx={{ mt: 1, mb: 1 }}>

                            <LinearProgress
                                variant="determinate"
                                value={latest.progress}
                            />

                        </Box>

                        <Typography>

                            {latest.progress}%

                        </Typography>

                    </Grid>

                </Grid>

                <Typography
                    sx={{ mt: 3 }}
                    variant="subtitle2"
                >

                    Equipment

                </Typography>

                <Box
                    sx={{
                        mt: 1,
                        mb: 2
                    }}
                >

                    {latest.equipment?.map((item) => (

                        <Chip
                            key={item}
                            label={item}
                            sx={{ mr: 1, mb: 1 }}
                        />

                    ))}

                </Box>

                <Typography
                    variant="subtitle2"
                >

                    Risks

                </Typography>

                <Box
                    sx={{
                        mt: 1,
                        mb: 2
                    }}
                >

                    {latest.risks?.map((risk) => (

                        <Chip
                            key={risk}
                            color="error"
                            label={risk}
                            sx={{ mr: 1, mb: 1 }}
                        />

                    ))}

                </Box>

                <Typography
                    variant="subtitle2"
                >

                    Summary

                </Typography>

                <Typography>

                    {latest.summary}

                </Typography>

            </CardContent>

        </Card>

    );

}

export default LatestAnalysis;