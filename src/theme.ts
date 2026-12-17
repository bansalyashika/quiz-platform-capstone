import { createTheme } from "@mui/material/styles";

// Only colours and fonts live here. All layout styling is in the CSS files.
export default createTheme({
  palette: {
    primary: { main: "#0a66ff" },
    background: { default: "#f5f6f8" },
  },
  typography: {
    fontFamily: "inherit",
    button: { textTransform: "none" },
  },
});
