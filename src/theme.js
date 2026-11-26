
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#2A3BF5",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#D6FF3D",
      contrastText: "#090B18",
    },

    background: {
      default: "#090B18",
      paper: "#11152B",
    },

    text: {
      primary: "#F6F4EE",
      secondary: "#A8AEC5",
    },

    divider: "#30385C",
  },

  typography: {
    fontFamily: '"Inter", sans-serif',

    h1: {
      fontWeight: 800,
      letterSpacing: "-0.045em",
    },

    h2: {
      fontWeight: 750,
      letterSpacing: "-0.035em",
    },

    h3: {
      fontWeight: 700,
    },

    h4: {
      fontWeight: 700,
    },

    h5: {
      fontWeight: 650,
    },

    h6: {
      fontWeight: 600,
    },

    button: {
      fontWeight: 600,
      textTransform: "none",
    },
  },

  shape: {
    borderRadius: 10,
  },

  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },

      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "11px 22px",
          textTransform: "none",
          fontWeight: 600,
        },

        containedSecondary: {
          color: "#090B18",
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundImage: "none",
          border: "1px solid #30385C",
        },
      },
    },
  },
});

export default theme;
