import { createTheme } from "@mui/material/styles";

const theme = createTheme({

    palette: {

        mode: "light",

        primary: {

            main: "#111827"

        },

        secondary: {

            main: "#2563EB"

        },

        background: {

            default: "#F8FAFC",

            paper: "#FFFFFF"

        }

    },

    shape: {

        borderRadius: 14

    },

    typography: {

        fontFamily: "Inter, Roboto, sans-serif",

        h4: {

            fontWeight: 700

        },

        h5: {

            fontWeight: 700

        }

    }

});

export default theme;