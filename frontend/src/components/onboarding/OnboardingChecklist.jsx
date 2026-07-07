import {
    List,
    ListItem,
    ListItemIcon,
    ListItemText
} from "@mui/material";

import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import RadioButtonUncheckedRoundedIcon from "@mui/icons-material/RadioButtonUncheckedRounded";

function OnboardingChecklist() {

    return (
        <List>

            <ListItem>
                <ListItemIcon>
                    <CheckCircleRoundedIcon color="success" />
                </ListItemIcon>

                <ListItemText primary="Company Account Created" />
            </ListItem>

            <ListItem>
                <ListItemIcon>
                    <RadioButtonUncheckedRoundedIcon />
                </ListItemIcon>

                <ListItemText primary="Add Site" />
            </ListItem>

            <ListItem>
                <ListItemIcon>
                    <RadioButtonUncheckedRoundedIcon />
                </ListItemIcon>

                <ListItemText primary="Connect Your Site" />
            </ListItem>

            <ListItem>
                <ListItemIcon>
                    <RadioButtonUncheckedRoundedIcon />
                </ListItemIcon>

                <ListItemText primary="Invite Team Members" />
            </ListItem>

        </List>
    );
}

export default OnboardingChecklist;