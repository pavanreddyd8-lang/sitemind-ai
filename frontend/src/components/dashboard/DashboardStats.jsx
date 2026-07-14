import { Grid } from "@mui/material";
import StatCard from "./StatCard";

function DashboardStats({

                            totalSites,
                            totalWorkers,
                            totalCameras,
                            totalAlerts

                        }) {

    return (

        <Grid
            container
            spacing={3}
            sx={{ mb: 5 }}
        >

            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                <StatCard
                    title="Construction Sites"
                    value={totalSites}
                    icon="🏗"
                />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                <StatCard
                    title="Workers"
                    value={totalWorkers}
                    icon="👷"
                />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                <StatCard
                    title="Cameras"
                    value={totalCameras}
                    icon="📷"
                />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                <StatCard
                    title="AI Alerts"
                    value={totalAlerts}
                    icon="⚠️"
                />
            </Grid>

        </Grid>

    );

}

export default DashboardStats;