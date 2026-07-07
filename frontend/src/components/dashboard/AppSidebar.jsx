import {
    Box,
    Typography,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText
} from "@mui/material";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import FolderRoundedIcon from "@mui/icons-material/FolderRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import EngineeringRoundedIcon from "@mui/icons-material/EngineeringRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";

const menuItems = [
    {
        label: "Dashboard",
        icon: <DashboardRoundedIcon />
    },
    {
        label: "Projects",
        icon: <FolderRoundedIcon />
    },
    {
        label: "Materials",
        icon: <Inventory2RoundedIcon />
    },
    {
        label: "Workers",
        icon: <EngineeringRoundedIcon />
    },
    {
        label: "AI Insights",
        icon: <InsightsRoundedIcon />
    },
    {
        label: "Settings",
        icon: <SettingsRoundedIcon />
    }
];

function AppSidebar() {

    return (

        <Box
            sx={{
                width: 260,
                height: "100vh",
                backgroundColor: "#FFFFFF",
                borderRight: "1px solid #E5E7EB",
                display: "flex",
                flexDirection: "column"
            }}
        >

            <Box
                sx={{
                    p: 3,
                    borderBottom: "1px solid #E5E7EB"
                }}
            >

                <Typography
                    variant="h5"
                    fontWeight={700}
                >
                    SiteMind AI
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    Construction Intelligence
                </Typography>

            </Box>

            <List sx={{ mt: 2 }}>

                {menuItems.map((item) => (

                    <ListItemButton
                        key={item.label}
                        sx={{
                            mx: 2,
                            mb: 1,
                            borderRadius: "12px",
                            color: "#475569",

                            "&:hover": {
                                backgroundColor: "#EFF6FF",
                                color: "#2563EB"
                            }
                        }}
                    >

                        <ListItemIcon
                            sx={{
                                color: "inherit",
                                minWidth: 40
                            }}
                        >
                            {item.icon}
                        </ListItemIcon>

                        <ListItemText primary={item.label} />

                    </ListItemButton>

                ))}

            </List>

        </Box>

    );

}

export default AppSidebar;