import {
    Card,
    CardContent,
    Stack,
    Typography
} from "@mui/material";

function StatCard({
                      title,
                      value,
                      icon,
                      subtitle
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

            <CardContent>

                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={2}
                >

                    <Typography
                        color="text.secondary"
                        variant="body2"
                    >
                        {title}
                    </Typography>

                    {icon}

                </Stack>

                <Typography
                    variant="h4"
                    fontWeight={700}
                >
                    {value}
                </Typography>

                {subtitle && (

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        mt={1}
                    >
                        {subtitle}
                    </Typography>

                )}

            </CardContent>

        </Card>

    );

}

export default StatCard;