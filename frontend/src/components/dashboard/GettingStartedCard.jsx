import {
    Box,
    Typography,
    Button,
    List,
    ListItem,
    ListItemIcon,
    ListItemText
} from "@mui/material";

import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import RadioButtonUncheckedRoundedIcon from "@mui/icons-material/RadioButtonUncheckedRounded";

function GettingStartedCard() {

    return (

        <Box
            sx={{
                backgroundColor: "#FFFFFF",
                borderRadius: 4,
                p: 4,
                boxShadow: "0 4px 12px rgba(0,0,0,.05)"
            }}
        >

            <Typography
                variant="h5"
                fontWeight={700}
            >
                🏗 Create Your First Project
            </Typography>

            <Typography
                color="text.secondary"
                mt={1}
                mb={4}
            >
                Every successful construction project starts with a project workspace.
            </Typography>

            <Button
                variant="contained"
                size="large"
                sx={{
                    borderRadius: 3,
                    textTransform: "none",
                    px: 4
                }}
            >
                Create Project
            </Button>

            <Box mt={5}>

                <Typography
                    variant="h6"
                    mb={2}
                >
                    Getting Started
                </Typography>

                <List>

                    <ListItem>

                        <ListItemIcon>

                            <CheckCircleRoundedIcon
                                color="success"
                            />

                        </ListItemIcon>

                        <ListItemText
                            primary="Company Registered"
                        />

                    </ListItem>

                    <ListItem>

                        <ListItemIcon>

                            <RadioButtonUncheckedRoundedIcon />

                        </ListItemIcon>

                        <ListItemText
                            primary="Create your first project"
                        />

                    </ListItem>

                    <ListItem>

                        <ListItemIcon>

                            <RadioButtonUncheckedRoundedIcon />

                        </ListItemIcon>

                        <ListItemText
                            primary="Invite your team"
                        />

                    </ListItem>

                    <ListItem>

                        <ListItemIcon>

                            <RadioButtonUncheckedRoundedIcon />

                        </ListItemIcon>

                        <ListItemText
                            primary="Add materials"
                        />

                    </ListItem>

                    <ListItem>

                        <ListItemIcon>

                            <RadioButtonUncheckedRoundedIcon />

                        </ListItemIcon>

                        <ListItemText
                            primary="Start daily progress updates"
                        />

                    </ListItem>

                </List>

            </Box>

        </Box>

    );

}

export default GettingStartedCard;