import {
    Card,
    CardContent,
    Typography,
    Chip,
    Stack
} from "@mui/material";

export default function SiteCard({ site }) {

    return (

        <Card elevation={1}>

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