import { Paper } from "@mui/material";

function GettingStartedCard({ children }) {
    return (
        <Paper
            elevation={0}
            sx={{
                mt: 4,
                p: 4,
                borderRadius: 3,
                border: "1px solid #E5E7EB",
                backgroundColor: "#FFFFFF",
                maxWidth: 800
            }}
        >
            {children}
        </Paper>
    );
}

export default GettingStartedCard;