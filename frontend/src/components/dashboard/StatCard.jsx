import { Card, CardContent, Typography, Box } from "@mui/material";

function StatCard({ title, value, icon, color }) {

    return (

        <Card
            elevation={1}
            sx={{
                borderRadius: 3,
                height: "100%"
            }}
        >
            <CardContent>

                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                >

                    <Box>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            {title}
                        </Typography>

                        <Typography
                            variant="h4"
                            fontWeight={700}
                            mt={1}
                        >
                            {value}
                        </Typography>

                    </Box>

                    <Typography
                        fontSize={42}
                    >
                        {icon}
                    </Typography>

                </Box>

            </CardContent>

        </Card>

    );

}

export default StatCard;