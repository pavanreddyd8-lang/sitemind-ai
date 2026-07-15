import {
    Stack,
    Typography
} from "@mui/material";

function KeyValue({
                      label,
                      value
                  }) {

    return (

        <Stack
            spacing={0.5}
        >

            <Typography
                variant="body2"
                color="text.secondary"
            >
                {label}
            </Typography>

            <Typography
                fontWeight={600}
            >
                {value || "-"}
            </Typography>

        </Stack>

    );

}

export default KeyValue;