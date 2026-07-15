import {
    Card,
    CardActionArea,
    CardContent,
    Grid,
    Typography
} from "@mui/material";
import ActionCard from "../../ui/ActionCard.jsx";

const actions = [

    "Add Camera",

    "Add Worker",

    "Upload Documents",

    "View Reports"

];

function QuickActions() {

    return (

        <Grid
            container
            spacing={3}
            mt={1}
        >

            {actions.map((action) => (

                <Grid
                    item
                    xs={12}
                    sm={6}
                    md={3}
                    key={action}
                >

                    <ActionCard
                        title="Add Camera"
                        description="Configure cameras for this site."
                    />

                </Grid>

            ))}

        </Grid>

    );

}

export default QuickActions;