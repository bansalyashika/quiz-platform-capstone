import { Button } from "@mui/material";
import CelebrationIcon from "@mui/icons-material/Celebration";
import { Navigate, useNavigate } from "react-router-dom";
import { useAppSelector } from "../redux/hooks";

export default function Result() {
  const navigate = useNavigate();
  const result = useAppSelector((state) => state.result);

  // opened directly without playing a quiz
  if (!result) return <Navigate to="/" replace />;

  return (
    <div className="container result">
      <div className="result__card qp-card text-center">
        <CelebrationIcon className="result__icon" />
        <p className="result__congrats">Congratulations.</p>
        <p className="result__score">
          You've scored {result.score} out of {result.total}
        </p>
        <Button variant="outlined" onClick={() => navigate("/")}>
          Back to Home
        </Button>
      </div>
    </div>
  );
}
