import {
    Card,
    CardContent,
    Typography,
    Chip,
    Stack
} from "@mui/material";

function TimelineCard({ item }) {

    return (

        <Card sx={{ mb: 2 }}>

            <CardContent>

                <Typography variant="h6">

                    {item.stage}

                </Typography>

                <Typography
                    color="text.secondary"
                    mb={2}
                >
                    {item.activity}
                </Typography>

                <Chip
                    color="success"
                    label={`${item.progress}%`}
                />

                <Typography mt={2}>

                    {item.summary}

                </Typography>

                <Stack
                    direction="row"
                    spacing={1}
                    mt={2}
                    flexWrap="wrap"
                >

                    {item.equipment?.map(eq => (

                        <Chip
                            key={eq}
                            label={eq}
                        />

                    ))}

                </Stack>

                <Typography
                    mt={2}
                    color="error"
                >

                    Risks

                </Typography>

                {item.risks?.map(risk => (

                    <Typography
                        key={risk}
                        variant="body2"
                    >

                        • {risk}

                    </Typography>

                ))}

            </CardContent>

        </Card>

    );

}

export default TimelineCard;