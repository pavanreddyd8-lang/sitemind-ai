import TextField from "@mui/material/TextField";

function TextInput(props) {
    return (
        <TextField
            fullWidth
            margin="normal"
            variant="outlined"
            {...props}
            sx={{
                "& .MuiOutlinedInput-root": {
                    borderRadius: "14px"
                }
            }}
        />
    );
}

export default TextInput;