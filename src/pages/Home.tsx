import { Card, CardActionArea, Grid } from "@mui/material";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";
import ListAltIcon from "@mui/icons-material/ListAlt";
import PlayCircleOutlinedIcon from "@mui/icons-material/PlayCircleOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";

const cards = [
  {
    title: "Create New Quiz",
    text: "Build a quiz with your own questions, options and correct answers.",
    cta: "Create quiz",
    to: "/create-quiz",
    color: "blue",
    icon: AddCircleOutlinedIcon,
  },
  {
    title: "My Quizes",
    text: "See every quiz you've made. Switch them Active or Inactive, edit or delete.",
    cta: "Open My Quizes",
    to: "/my-quiz",
    color: "pink",
    icon: ListAltIcon,
  },
  {
    title: "Play Quiz",
    text: "Enter your name, pick an active quiz and see how many you get right.",
    cta: "Start playing",
    to: "/auth",
    color: "green",
    icon: PlayCircleOutlinedIcon,
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="container home">
      <div className="home__intro">
        <h1 className="home__heading">What would you like to do today?</h1>
        <p className="home__subtitle">
          Create a quiz, manage the ones you have, or play one and see your
          score.
        </p>
      </div>

      <Grid container spacing={3}>
        {cards.map(({ title, text, cta, to, color, icon: Icon }) => (
          <Grid key={title} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card elevation={0} className={`home__card home__card--${color}`}>
              <CardActionArea
                onClick={() => navigate(to)}
                className="home__action"
              >
                <span className="home__tile">
                  <Icon className="home__icon" />
                </span>
                <h2 className="home__title">{title}</h2>
                <p className="home__text">{text}</p>
                <span className="home__cta">
                  {cta}
                  <ArrowForwardIcon className="home__arrow" />
                </span>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
