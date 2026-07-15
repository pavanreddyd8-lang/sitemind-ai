import {
    Card,
    CardContent,
    Checkbox,
    List,
    ListItem,
    ListItemText,
    Typography
} from "@mui/material";
import {SectionCard} from "../../ui/index.js";

const items = [

    {
        label: "Construction Site Created",
        completed: true
    },

    {
        label: "Configure Cameras",
        completed: false
    },

    {
        label: "Add Workers",
        completed: false
    },

    {
        label: "Start Attendance",
        completed: false
    },

    {
        label: "Enable AI Monitoring",
        completed: false
    }

];

function SetupChecklist() {

    return (

        <SectionCard sx={{ mt: 4 }}>

            <CardContent>

                <Typography
                    variant="h6"
                    fontWeight={700}
                    mb={2}
                >
                    Setup Checklist
                </Typography>

                <List disablePadding>

                    {items.map((item) => (

                        <ListItem key={item.label} disableGutters>

                            <Checkbox
                                checked={item.completed}
                                disabled
                            />

                            <ListItemText
                                primary={item.label}
                            />

                        </ListItem>

                    ))}

                </List>

            </CardContent>

        </SectionCard>

    );

}

export default SetupChecklist;