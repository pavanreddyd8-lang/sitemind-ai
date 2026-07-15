import {
    Card,
    CardActionArea,
    CardContent,
    Stack,
    Typography
} from "@mui/material";

function ActionCard({
                        title,
                        description,
                        icon,
                        onClick
                    }) {

    return (

        <Card
            elevation={0}
            sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 3,
                height: "100%"
            }}
        >

            <CardActionArea
                sx={{ height: "100%" }}
                onClick={onClick}
            >

                <CardContent>

                    <Stack spacing={2}>

                        {icon}

                        <Typography
                            fontWeight={600}
                        >
                            {title}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            {description}
                        </Typography>

                    </Stack>

                </CardContent>

            </CardActionArea>

        </Card>

    );

}

export default ActionCard;