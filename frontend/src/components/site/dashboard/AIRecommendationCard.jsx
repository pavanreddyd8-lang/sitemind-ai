import {
    Card,
    CardContent,
    Typography,
    Divider,
    Box
} from "@mui/material";

function AIRecommendationCard({ dashboard }) {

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
                    🤖 AI Recommendation
                </Typography>

                <Typography
                    variant="subtitle2"
                    color="text.secondary"
                >
                    Current Stage
                </Typography>

                <Typography
                    variant="h6"
                    mb={2}
                >
                    {dashboard?.stage ?? "-"}
                </Typography>

                <Divider sx={{ mb: 2 }} />

                <Typography
                    variant="subtitle2"
                    color="text.secondary"
                >
                    AI Summary
                </Typography>

                <Typography
                    variant="body2"
                    sx={{ mt: 1 }}
                >
                    {dashboard?.summary ?? "No analysis available."}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Typography
                    variant="subtitle2"
                    color="text.secondary"
                >
                    Recommended Next Activity
                </Typography>

                <Box
                    mt={1}
                    p={2}
                    sx={{
                        backgroundColor: "#F5F5F5",
                        borderRadius: 2
                    }}
                >

                    <Typography variant="body2">

                        {dashboard?.nextActivity ??
                            "No recommendation available."}

                    </Typography>

                </Box>

            </CardContent>

        </Card>

    );

}

export default AIRecommendationCard;