import {
    Card,
    CardContent,
    Typography,
    Box,
    Grid,
    Chip
} from "@mui/material";

function SafetyOverviewCard({ dashboard }) {

    const getHelmetColor = () => {

        if ((dashboard?.helmetCompliance ?? 0) === 100) {
            return "success";
        }

        if ((dashboard?.helmetCompliance ?? 0) >= 50) {
            return "warning";
        }

        return "error";

    };

    const getVestColor = () => {

        if ((dashboard?.vestCompliance ?? 0) === 100) {
            return "success";
        }

        if ((dashboard?.vestCompliance ?? 0) >= 50) {
            return "warning";
        }

        return "error";

    };

    const getRiskColor = () => {

        if ((dashboard?.activeRisks ?? 0) === 0) {
            return "success";
        }

        if ((dashboard?.activeRisks ?? 0) <= 2) {
            return "warning";
        }

        return "error";

    };

    return (

        <Card
            elevation={2}
            sx={{
                borderRadius: 3,
                height: "100%"
            }}
        >

            <CardContent>

                <Typography
                    variant="h6"
                    fontWeight={700}
                    mb={3}
                >
                    🛡 Safety Overview
                </Typography>

                <Grid
                    container
                    spacing={3}
                >

                    <Grid size={{ xs: 12, md: 6 }}>

                        <Typography
                            color="text.secondary"
                        >
                            Helmet Compliance
                        </Typography>

                        <Chip
                            sx={{ mt: 1 }}
                            color={getHelmetColor()}
                            label={`${dashboard?.helmetCompliance ?? 0}%`}
                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <Typography
                            color="text.secondary"
                        >
                            Vest Compliance
                        </Typography>

                        <Chip
                            sx={{ mt: 1 }}
                            color={getVestColor()}
                            label={`${dashboard?.vestCompliance ?? 0}%`}
                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <Typography
                            color="text.secondary"
                        >
                            Active Risks
                        </Typography>

                        <Chip
                            sx={{ mt: 1 }}
                            color={getRiskColor()}
                            label={dashboard?.activeRisks ?? 0}
                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <Typography
                            color="text.secondary"
                        >
                            Heavy Equipment
                        </Typography>

                        <Chip
                            sx={{ mt: 1 }}
                            color={
                                dashboard?.heavyEquipment
                                    ? "info"
                                    : "default"
                            }
                            label={
                                dashboard?.heavyEquipment
                                    ? "Detected"
                                    : "Not Detected"
                            }
                        />

                    </Grid>

                </Grid>

            </CardContent>

        </Card>

    );

}

export default SafetyOverviewCard;