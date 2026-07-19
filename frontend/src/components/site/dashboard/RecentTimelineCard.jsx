import {
    Card,
    CardContent,
    Typography,
    Stack,
    Divider
} from "@mui/material";

import { useTimeline } from "../../../hooks/useTimeline";

function RecentTimelineCard({ siteId }) {

    const { data = [] } = useTimeline(siteId);

    const recent = [...data].slice(-3).reverse();

    return (

        <Card
            elevation={2}
            sx={{
                borderRadius: 3
            }}
        >

            <CardContent>

                <Typography
                    variant="h6"
                    fontWeight={700}
                    mb={3}
                >
                    🕒 Recent AI Activity
                </Typography>

                <Stack spacing={2}>

                    {recent.length === 0 && (

                        <Typography color="text.secondary">

                            No AI analysis available.

                        </Typography>

                    )}

                    {recent.map((item, index) => (

                        <div key={index}>

                            <Typography
                                fontWeight={600}
                            >
                                {item.stage}
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                {item.progress}% Complete
                            </Typography>

                            <Typography
                                variant="caption"
                            >
                                {new Date(item.createdAt).toLocaleString()}
                            </Typography>

                            {index !== recent.length - 1 && (
                                <Divider sx={{ mt: 2 }} />
                            )}

                        </div>

                    ))}

                </Stack>

            </CardContent>

        </Card>

    );

}

export default RecentTimelineCard;