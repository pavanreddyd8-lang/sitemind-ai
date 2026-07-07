import { Box, Paper } from "@mui/material";

function AuthLayout({ children }) {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                bgcolor: "#F8FAFC",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                p: 3,
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    width: 420,
                    padding: 5,
                    borderRadius: "24px",
                    border: "1px solid #ECECEC",
                }}
            >
                {children}
            </Paper>
        </Box>
    );
}

export default AuthLayout;