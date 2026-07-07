import { Paper, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

function ActionCard() {

    const navigate = useNavigate();

    return (
        <Paper
            elevation={0}
            sx={{
                mt: 4,
                p: 4,
                border: "1px solid #E5E7EB",
                borderRadius: 4
            }}
        >
            <Typography
                variant="h5"
                fontWeight={700}
            >
                Add Your First Site
            </Typography>

            <Typography
                mt={1}
                color="text.secondary"
            >
                Start by adding your construction site to begin monitoring and managing it with SiteMind AI.
            </Typography>

            <Button
                variant="contained"
                sx={{
                    mt: 4,
                    textTransform: "none",
                    borderRadius: 3
                }}
                onClick={() => navigate("/sites/new")}
            >
                Add Site
            </Button>
        </Paper>
    );
}

export default ActionCard;