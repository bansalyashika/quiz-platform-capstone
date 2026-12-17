import { Box, Button, Container, Paper, Typography } from "@mui/material";
import CelebrationIcon from "@mui/icons-material/Celebration";
import { Navigate, useNavigate } from "react-router-dom";
import { useAppSelector } from "../redux/hooks";

export default function Result() {
  const navigate = useNavigate();
  const result = useAppSelector((state) => state.result);

  // opened directly without playing a quiz
  if (!result) return <Navigate to="/" replace />;

  return (
    <Container maxWidth="xs" sx={{ mt: 8, mb: 6 }}>
      <Paper elevation={0} sx={{ p: 4, textAlign: "center" }}>
        <CelebrationIcon sx={{ fontSize: 56, color: "#f4a261" }} />
        <Typography sx={{ color: "#e5484d", mt: 1 }} variant="body2">
          Congratulations.
        </Typography>
        <Typography variant="subtitle1" sx={{ mt: 3, fontWeight: 700 }}>
          You've scored {result.score} out of {result.total}
        </Typography>
        <Box sx={{ mt: 4 }}>
          <Button variant="outlined" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
