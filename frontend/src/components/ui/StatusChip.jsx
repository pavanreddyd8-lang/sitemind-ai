import { Chip } from "@mui/material";

const COLORS = {

    ACTIVE: "success",

    INACTIVE: "default",

    PENDING: "warning",

    OFFLINE: "error",

    MAINTENANCE: "warning",

    COMPLETED: "success"

};

function StatusChip({
                        label
                    }) {

    return (

        <Chip
            size="small"
            color={COLORS[label] || "default"}
            label={label}
        />

    );

}

export default StatusChip;