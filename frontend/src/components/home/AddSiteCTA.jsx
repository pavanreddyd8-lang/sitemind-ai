import { Box, Button, Divider, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

function AddSiteCTA() {

    const navigate = useNavigate();

    const handleAddSite = () => {
        navigate("/sites/new");
    };

    return (
        <>
            <Divider sx={{ my: 4 }} />

            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                flexWrap="wrap"
                gap={2}
            >
                <Box>

                    <Typography
                        variant="h6"
                        fontWeight={600}
                    >
                        Ready to create your first site?
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        Add your construction site and start managing workers,
                        materials, monitoring and AI insights.
                    </Typography>

                </Box>

                <Button
                    variant="contained"
                    size="large"
                    onClick={handleAddSite}
                    sx={{
                        borderRadius: 2,
                        textTransform: "none",
                        px: 4
                    }}
                >
                    Add Site
                </Button>

            </Box>
        </>
    );
}

export default AddSiteCTA;