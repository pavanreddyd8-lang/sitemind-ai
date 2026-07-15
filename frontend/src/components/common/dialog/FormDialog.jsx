import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button
} from "@mui/material";

function FormDialog({

                        open,

                        title,

                        children,

                        onClose,

                        onSubmit,

                        submitText = "Save",

                        loading = false,

                        maxWidth = "sm"

                    }) {

    return (

        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth={maxWidth}
        >

            <DialogTitle>

                {title}

            </DialogTitle>

            <DialogContent dividers>

                {children}

            </DialogContent>

            <DialogActions>

                <Button
                    onClick={onClose}
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={onSubmit}
                    disabled={loading}
                >
                    {loading ? "Saving..." : submitText}
                </Button>

            </DialogActions>

        </Dialog>

    );

}

export default FormDialog;