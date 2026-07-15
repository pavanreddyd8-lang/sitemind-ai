import { Card, CardContent, Box, Typography } from "@mui/material";

function SummaryCard({
                         title,
                         icon,
                         children
                     }) {

    return (

        <Card
            elevation={0}
            sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 3,
                mb: 3
            }}
        >

            <CardContent>

                <Box
                    display="flex"
                    alignItems="center"
                    gap={1.5}
                    mb={2}
                >

                    {icon}

                    <Typography
                        variant="h6"
                        fontWeight={700}
                    >
                        {title}
                    </Typography>

                </Box>

                {children}

            </CardContent>

        </Card>

    );

}

export default SummaryCard;