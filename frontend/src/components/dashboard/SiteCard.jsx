import {
    Card,
    CardContent,
    Typography,
    Chip,
    Stack
} from "@mui/material";

import { useNavigate } from "react-router-dom";

export default function SiteCard({ site }) {

    const navigate = useNavigate();

    return (

        <Card
            elevation={1}
            sx={{
                cursor: "pointer",
                transition: "0.2s",
                "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: 6
                }
            }}
            onClick={() => navigate(`/sites/${site.id}`)}
        >

            <CardContent>

                <Typography variant="h6">

                    {site.siteName}

                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mt: 1 }}
                >

                    {site.clientName}

                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mt: 1 }}
                >

                    {site.city}, {site.state}

                </Typography>

                <Stack
                    direction="row"
                    spacing={1}
                    sx={{ mt: 2 }}
                >

                    <Chip
                        label={site.siteType}
                        color="primary"
                    />

                    <Chip
                        label={site.status}
                        color="success"
                    />

                </Stack>

            </CardContent>

        </Card>

    );

}