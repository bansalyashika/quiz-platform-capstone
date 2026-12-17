import { Card, CardActionArea, Grid } from "@mui/material";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";
import ListAltIcon from "@mui/icons-material/ListAlt";
import PlayCircleOutlinedIcon from "@mui/icons-material/PlayCircleOutlined";
import { useNavigate } from "react-router-dom";

const cards = [
  {
    title: "Create New Quiz",
    to: "/create-quiz",
    color: "blue",
    icon: AddCircleOutlinedIcon,
  },
  { title: "My Quizes", to: "/my-quiz", color: "pink", icon: ListAltIcon },
  {
    title: "Play Quiz",
    to: "/auth",
    color: "green",
    icon: PlayCircleOutlinedIcon,
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="container home">
      <Grid container spacing={3}>
        {cards.map(({ title, to, color, icon: Icon }) => (
          <Grid key={title} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card elevation={0} className={`home__card home__card--${color}`}>
              <CardActionArea
                onClick={() => navigate(to)}
                className="home__action"
              >
                <Icon className="home__icon" />
                <span className="home__title">{title}</span>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
