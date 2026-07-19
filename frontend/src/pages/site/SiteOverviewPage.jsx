import {
    Box,
    Typography,
    CircularProgress,
    Grid
} from "@mui/material";

import { useState } from "react";
import { useParams } from "react-router-dom";

import OverviewHeader from "../../components/site/overview/OverviewHeader";
import OverviewStats from "../../components/site/overview/OverviewStats";
import WorkspaceTabs from "../../components/site/overview/WorkspaceTabs";
import SetupChecklist from "../../components/site/overview/SetupChecklist";
import QuickActions from "../../components/site/overview/QuickActions";
import SectionHeader from "../../components/ui/SectionHeader";

import CameraInventory from "../../components/site/camera/CameraInventory";
import TimelineList from "../../components/site/timeline/TimelineList";
import AIWorkspace from "../../components/site/ai/AIWorkspace";

import SiteStatusCard from "../../components/site/dashboard/SiteStatusCard";
import SafetyOverviewCard from "../../components/site/dashboard/SafetyOverviewCard";

import { useSite } from "../../hooks/useSite";
import { useSiteCameras } from "../../hooks/useSiteCameras";
import { useDashboard } from "../../hooks/useDashboard";
import AIRecommendationCard from "../../components/site/dashboard/AIRecommendationCard";
import RecentTimelineCard from "../../components/site/dashboard/RecentTimelineCard";

function SiteOverviewPage() {

    const { siteId } = useParams();

    const [tab, setTab] = useState(0);

    const {
        data: site,
        isLoading: siteLoading
    } = useSite(Number(siteId));

    const {
        data: cameras = [],
        isLoading: cameraLoading
    } = useSiteCameras(Number(siteId));

    const {
        data: dashboard,
        isLoading: dashboardLoading
    } = useDashboard(Number(siteId));

    if (
        siteLoading ||
        cameraLoading ||
        dashboardLoading
    ) {

        return (

            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                minHeight="60vh"
            >

                <CircularProgress />

            </Box>

        );

    }

    const stats = [

        {
            title: "Workers",
            value: dashboard?.workers ?? 0
        },

        {
            title: "Cameras",
            value: cameras.length
        },

        {
            title: "Construction Progress",
            value: `${dashboard?.progress ?? 0}%`
        },

        {
            title: "AI Alerts",
            value: dashboard?.activeRisks ?? 0
        }

    ];

    return (

        <Box
            maxWidth="1200px"
            mx="auto"
            p={3}
        >

            <OverviewHeader
                site={site}
            />

            <WorkspaceTabs
                value={tab}
                onChange={setTab}
            />

            {/* Overview */}
            {tab === 0 && (

                <>

                    <SiteStatusCard
                        dashboard={dashboard}
                    />

                    <Grid
                        container
                        spacing={3}
                        sx={{ mb: 3 }}
                    >

                        <Grid
                            size={{
                                xs: 12,
                                md: 6
                            }}
                        >

                            <SafetyOverviewCard
                                dashboard={dashboard}
                            />

                        </Grid>

                        <Grid
                            size={{
                                xs: 12,
                                md: 6
                            }}
                        >

                            <AIRecommendationCard
                                dashboard={dashboard}
                            />

                        </Grid>

                        <Grid
                            size={{
                                xs: 12
                            }}
                        >

                            <OverviewStats
                                stats={stats}
                            />

                        </Grid>

                    </Grid>

                    <SetupChecklist />
                    <RecentTimelineCard
                        siteId={Number(siteId)}
                    />

                    <QuickActions />

                </>

            )}

            {/* AI */}
            {tab === 1 && (

                <AIWorkspace
                    siteId={Number(siteId)}
                />

            )}

            {/* Timeline */}
            {tab === 2 && (

                <TimelineList
                    siteId={Number(siteId)}
                />

            )}

            {/* Cameras */}
            {tab === 3 && (

                <CameraInventory
                    siteId={Number(siteId)}
                />

            )}

            {/* Future Modules */}
            {tab >= 4 && (

                <Typography
                    mt={4}
                    color="text.secondary"
                >

                    Coming Soon

                </Typography>

            )}

        </Box>

    );

}

export default SiteOverviewPage;