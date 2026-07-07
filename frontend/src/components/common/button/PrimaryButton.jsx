import Button from "@mui/material/Button";

function PrimaryButton({
                           children,
                           onClick,
                           type = "button",
                           fullWidth = true,
                           loading = false
                       }) {
    return (
        <Button
            variant="contained"
            fullWidth={fullWidth}
            type={type}
            onClick={onClick}
            disabled={loading}
            sx={{
                mt: 2,
                height: 54,
                borderRadius: "14px",
                fontSize: "16px",
                fontWeight: 600,
                textTransform: "none",
                boxShadow: "none",

                "&:hover": {
                    boxShadow: "none",
                }
            }}
        >
            {loading ? "Please wait..." : children}
        </Button>
    );
}

export default PrimaryButton;