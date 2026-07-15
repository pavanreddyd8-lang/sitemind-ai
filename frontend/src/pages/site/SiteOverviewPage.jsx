import { Box, Typography, CircularProgress } from "@mui/material";
import { useState } from "react";
import { useParams } from "react-router-dom";

import OverviewHeader from "../../components/site/overview/OverviewHeader";
import OverviewStats from "../../components/site/overview/OverviewStats";
import WorkspaceTabs from "../../components/site/overview/WorkspaceTabs";
import SetupChecklist from "../../components/site/overview/SetupChecklist";
import QuickActions from "../../components/site/overview/QuickActions";
import SectionHeader from "../../components/ui/SectionHeader";

import CameraInventory from "../../components/site/camera/CameraInventory";
import AIWorkspace from "../../components/site/ai/AIWorkspace";

import { useSite } from "../../hooks/useSite";
import { useSiteCameras } from "../../hooks/useSiteCameras";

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

    if (siteLoading || cameraLoading) {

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
            value: 0
        },

        {
            title: "Cameras",
            value: cameras.length
        },

        {
            title: "Today's Attendance",
            value: "0%"
        },

        {
            title: "AI Alerts",
            value: 0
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

            {/* ================= Overview ================= */}

            {tab === 0 && (

                <>

                    <OverviewStats
                        stats={stats}
                    />

                    <SetupChecklist />

                    <SectionHeader
                        title="Quick Actions"
                    />

                    <QuickActions />

                </>

            )}

            {/* ================= Cameras ================= */}

            {tab === 1 && (

                <CameraInventory
                    siteId={Number(siteId)}
                />

            )}

            {/* ================= Workers ================= */}

            {tab === 2 && (

                <Typography mt={4} color="text.secondary">

                    Workers module coming soon.

                </Typography>

            )}

            {/* ================= Attendance ================= */}

            {tab === 3 && (

                <Typography mt={4} color="text.secondary">

                    Attendance module coming soon.

                </Typography>

            )}

            {/* ================= Documents ================= */}

            {tab === 4 && (

                <Typography mt={4} color="text.secondary">

                    Documents module coming soon.

                </Typography>

            )}

            {/* ================= AI ================= */}

            {tab === 5 && (

                <AIWorkspace
                    siteId={Number(siteId)}
                />

            )}

            {/* ================= Reports ================= */}

            {tab === 6 && (

                <Typography mt={4} color="text.secondary">

                    Reports module coming soon.

                </Typography>

            )}

            {/* ================= Settings ================= */}

            {tab === 7 && (

                <Typography mt={4} color="text.secondary">

                    Settings module coming soon.

                </Typography>

            )}

        </Box>

    );

}

export default SiteOverviewPage;