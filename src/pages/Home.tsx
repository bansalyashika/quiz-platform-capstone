import {
  Card,
  CardActionArea,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";
import ListAltIcon from "@mui/icons-material/ListAlt";
import PlayCircleOutlinedIcon from "@mui/icons-material/PlayCircleOutlined";
import { useNavigate } from "react-router-dom";

const cards = [
  {
    title: "Create New Quiz",
    to: "/create-quiz",
    bg: "#eaf1ff",
    icon: AddCircleOutlinedIcon,
  },
  { title: "My Quizes", to: "/my-quiz", bg: "#fbe9e9", icon: ListAltIcon },
  {
    title: "Play Quiz",
    to: "/auth",
    bg: "#e8f6ec",
    icon: PlayCircleOutlinedIcon,
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg" sx={{ mt: { xs: 4, md: 10 } }}>
      <Grid container spacing={3}>
        {cards.map(({ title, to, bg, icon: Icon }) => (
          <Grid key={title} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card elevation={0} sx={{ bgcolor: bg }}>
              <CardActionArea
                onClick={() => navigate(to)}
                sx={{
                  height: 180,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 1,
                }}
              >
                <Icon sx={{ fontSize: 48, opacity: 0.6 }} />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {title}
                </Typography>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
