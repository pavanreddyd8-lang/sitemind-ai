import {
    AppBar,
    Toolbar,
    Box,
    Typography,
    Avatar,
    IconButton,
    Badge
} from "@mui/material";

import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";

function AppHeader() {

    return (

        <AppBar
            position="static"
            elevation={0}
            sx={{
                backgroundColor: "#FFFFFF",
                borderBottom: "1px solid #E5E7EB",
                color: "#111827"
            }}
        >

            <Toolbar
                sx={{
                    height: 72,
                    display: "flex",
                    justifyContent: "space-between"
                }}
            >

                <Typography
                    variant="h6"
                    fontWeight={700}
                >
                    Dashboard
                </Typography>

                <Box
                    display="flex"
                    alignItems="center"
                    gap={3}
                >

                    <IconButton>

                        <Badge
                            color="error"
                            variant="dot"
                        >
                            <NotificationsNoneRoundedIcon />
                        </Badge>

                    </IconButton>

                    <Box
                        display="flex"
                        alignItems="center"
                        gap={1.5}
                    >

                        <Avatar
                            sx={{
                                bgcolor: "#2563EB",
                                width: 40,
                                height: 40
                            }}
                        >
                            P
                        </Avatar>

                        <Box>

                            <Typography
                                fontWeight={600}
                                fontSize={14}
                            >
                                Pavan Reddy
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Company Admin
                            </Typography>

                        </Box>

                    </Box>

                </Box>

            </Toolbar>

        </AppBar>

    );

}

export default AppHeader;