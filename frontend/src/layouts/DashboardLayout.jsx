import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import AppHeader from "../components/dashboard/AppHeader";
import AppSidebar from "../components/dashboard/AppSidebar";

function DashboardLayout({ children }) {
    return (
        <Box
            sx={{
                display: "flex",
                minHeight: "100vh",
                bgcolor: "#F8FAFC",
            }}
        >
            {/* Sidebar */}
            <AppSidebar />

            {/* Main Content */}
            <Box
                sx={{
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                {/* Header */}
                <AppHeader />

                {/* Page Content */}
                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        p: 4,
                    }}
                >
                    {children ? children : <Outlet />}
                </Box>
            </Box>
        </Box>
    );
}

export default DashboardLayout;