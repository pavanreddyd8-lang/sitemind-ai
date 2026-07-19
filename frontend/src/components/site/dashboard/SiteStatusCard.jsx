import {
    Card,
    CardContent,
    Typography,
    Box,
    LinearProgress,
    Chip
} from "@mui/material";

function SiteStatusCard({ dashboard }) {

    return (

        <Card
            elevation={2}
            sx={{
                mb: 3,
                borderRadius: 3
            }}
        >

            <CardContent>

                <Typography
                    variant="h5"
                    fontWeight={700}
                >
                    🏗 AI Site Status
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mt: 1 }}
                >
                    Current construction status based on the latest AI analysis.
                </Typography>

                <Box
                    mt={3}
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                >

                    <Box>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Current Stage
                        </Typography>

                        <Chip
                            label={dashboard?.stage ?? "Unknown"}
                            color="primary"
                            sx={{ mt: 1 }}
                        />

                    </Box>

                    <Box
                        textAlign="right"
                    >

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Last Updated
                        </Typography>

                        <Typography
                            fontWeight={600}
                        >
                            {dashboard?.lastUpdated
                                ? new Date(
                                    dashboard.lastUpdated
                                ).toLocaleString()
                                : "-"}
                        </Typography>

                    </Box>

                </Box>

                <Box mt={4}>

                    <Box
                        display="flex"
                        justifyContent="space-between"
                        mb={1}
                    >

                        <Typography
                            fontWeight={600}
                        >
                            Construction Progress
                        </Typography>

                        <Typography
                            fontWeight={700}
                        >
                            {dashboard?.progress ?? 0}%
                        </Typography>

                    </Box>

                    <LinearProgress
                        variant="determinate"
                        value={dashboard?.progress ?? 0}
                        sx={{
                            height: 12,
                            borderRadius: 10
                        }}
                    />

                </Box>

            </CardContent>

        </Card>

    );

}

export default SiteStatusCard;