import { Box } from "@mui/material";
import logo from "../../../assets/logo/sitemind-logo.png";

function Logo({ width = 180 }) {
    return (
        <Box
            component="img"
            src={logo}
            alt="SiteMind AI"
            sx={{
                width,
                height: "auto",
            }}
        />
    );
}

export default Logo;