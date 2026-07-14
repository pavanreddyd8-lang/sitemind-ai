import { createTheme } from "@mui/material/styles";

const theme = createTheme({

    palette: {

        mode: "light",

        primary: {
            main: "#2563EB"
        },

        secondary: {
            main: "#0F172A"
        },

        success: {
            main: "#16A34A"
        },

        warning: {
            main: "#F59E0B"
        },

        error: {
            main: "#DC2626"
        },

        background: {

            default: "#F8FAFC",

            paper: "#FFFFFF"

        },

        text: {

            primary: "#0F172A",

            secondary: "#64748B"

        },

        divider: "#E2E8F0"

    },

    shape: {

        borderRadius: 16

    },

    typography: {

        fontFamily: [
            "Inter",
            "Segoe UI",
            "Roboto",
            "sans-serif"
        ].join(","),

        h3: {

            fontWeight: 700,

            fontSize: "2rem"

        },

        h4: {

            fontWeight: 700

        },

        h5: {

            fontWeight: 700

        },

        h6: {

            fontWeight: 600

        },

        button: {

            textTransform: "none",

            fontWeight: 600

        }

    },

    components: {

        MuiCard: {

            styleOverrides: {

                root: {

                    borderRadius: 18,

                    border: "1px solid #E2E8F0",

                    boxShadow: "0 6px 24px rgba(15,23,42,0.06)",

                    transition: "all .25s ease",

                    "&:hover": {

                        transform: "translateY(-3px)",

                        boxShadow: "0 12px 30px rgba(15,23,42,0.12)"

                    }

                }

            }

        },

        MuiButton: {

            styleOverrides: {

                root: {

                    borderRadius: 12,

                    padding: "10px 22px",

                    fontWeight: 600

                },

                contained: {

                    boxShadow: "none",

                    "&:hover": {

                        boxShadow: "0 6px 16px rgba(37,99,235,0.25)"

                    }

                }

            }

        },

        MuiTextField: {

            defaultProps: {

                variant: "outlined"

            }

        },

        MuiOutlinedInput: {

            styleOverrides: {

                root: {

                    borderRadius: 12,

                    backgroundColor: "#FFFFFF"

                }

            }

        },

        MuiChip: {

            styleOverrides: {

                root: {

                    borderRadius: 10,

                    fontWeight: 600

                }

            }

        },

        MuiPaper: {

            styleOverrides: {

                root: {

                    backgroundImage: "none"

                }

            }

        }

    }

});

export default theme;