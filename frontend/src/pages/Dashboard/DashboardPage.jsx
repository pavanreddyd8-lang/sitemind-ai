import { Typography } from "@mui/material";

import DashboardLayout from "../../layouts/DashboardLayout";

function DashboardPage() {

    return (

        <DashboardLayout>

            <Typography
                variant="h4"
                fontWeight={700}
            >
                Welcome to SiteMind AI 🚀
            </Typography>

            <Typography
                color="text.secondary"
                mt={1}
            >
                Your construction intelligence platform is ready.
            </Typography>

        </DashboardLayout>

    );

}

export default DashboardPage;