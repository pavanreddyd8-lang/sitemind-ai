import { Card, CardContent, Box, Typography } from "@mui/material";

function FormSection({
                         title,
                         icon,
                         children
                     }) {

    return (

        <Card
            elevation={0}
            sx={{
                mb: 4,
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider"
            }}
        >

            <CardContent sx={{ p: 4 }}>

                <Box
                    display="flex"
                    alignItems="center"
                    gap={1.5}
                    mb={3}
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

export default FormSection;