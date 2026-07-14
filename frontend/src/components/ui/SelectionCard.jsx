import { Card, CardActionArea, CardContent, Typography, Box } from "@mui/material";

function SelectionCard({
                           title,
                           description,
                           icon,
                           selected,
                           onClick
                       }) {
    return (
        <Card
            elevation={selected ? 6 : 1}
            sx={{
                border: selected ? "2px solid" : "1px solid",
                borderColor: selected ? "primary.main" : "divider",
                transition: "all .25s ease",
                borderRadius: 3,
                height: "100%",
            }}
        >
            <CardActionArea
                onClick={onClick}
                sx={{ height: "100%" }}
            >
                <CardContent>

                    <Box mb={2}>
                        {icon}
                    </Box>

                    <Typography
                        variant="h6"
                        fontWeight={700}
                    >
                        {title}
                    </Typography>

                    <Typography
                        color="text.secondary"
                        mt={1}
                    >
                        {description}
                    </Typography>

                </CardContent>
            </CardActionArea>
        </Card>
    );
}

export default SelectionCard;