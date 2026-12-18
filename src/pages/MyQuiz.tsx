import { useState } from "react";
import {
  Button,
  IconButton,
  Link,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { useNavigate } from "react-router-dom";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import EditQuizDialog from "../components/EditQuizDialog";
import {
  deleteQuiz,
  toggleQuizStatus,
  updateQuiz,
} from "../redux/actions/quizActions";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { formatCreatedOn } from "../utils/format";

export default function MyQuiz() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const quizzes = useAppSelector((state) => state.quiz.quizzes);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [editId, setEditId] = useState<string | null>(null);

  const editing = quizzes.find((q) => q.id === editId);

  return (
    <div className="container myquiz">
      <div className="myquiz__head d-flex flex-wrap justify-content-between align-items-center gap-2">
        <h1 className="qp-page-title">My Quizes</h1>
        <Button variant="contained" onClick={() => navigate("/create-quiz")}>
          Create New Quiz
        </Button>
      </div>

      <TableContainer className="myquiz__table">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Quiz No</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Created on</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {quizzes.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" className="myquiz__empty">
                  No quizzes yet. Click “Create New Quiz” to add one.
                </TableCell>
              </TableRow>
            )}
            {quizzes.map((quiz, i) => (
              <TableRow key={quiz.id} hover>
                <TableCell>{i + 1}</TableCell>
                <TableCell>
                  <Link
                    component="button"
                    underline="hover"
                    className="myquiz__title-link"
                    onClick={() => setEditId(quiz.id)}
                  >
                    {quiz.title}
                  </Link>
                </TableCell>
                <TableCell>
                  <div className="d-flex align-items-center gap-1">
                    <span className="myquiz__status">{quiz.status}</span>
                    <Switch
                      size="small"
                      color="success"
                      checked={quiz.status === "Active"}
                      onChange={() => dispatch(toggleQuizStatus(quiz.id))}
                      slotProps={{
                        input: {
                          "aria-label": `toggle status of ${quiz.title}`,
                        },
                      }}
                    />
                  </div>
                </TableCell>
                <TableCell>{formatCreatedOn(quiz.createdAt)}</TableCell>
                <TableCell align="right">
                  <IconButton
                    size="small"
                    aria-label="edit quiz"
                    onClick={() => setEditId(quiz.id)}
                  >
                    <EditOutlinedIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="small"
                    aria-label="delete quiz"
                    onClick={() => setDeleteId(quiz.id)}
                  >
                    <DeleteOutlinedIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <ConfirmDeleteModal
        open={deleteId !== null}
        quizTitle={quizzes.find((quiz) => quiz.id === deleteId)?.title ?? "This quiz"}
        onYes={() => {
          if (deleteId) dispatch(deleteQuiz(deleteId));
          setDeleteId(null);
        }}
        onNo={() => setDeleteId(null)}
      />

      {editing && (
        <EditQuizDialog
          key={editing.id}
          quiz={editing}
          onClose={() => setEditId(null)}
          onSave={(updated) => {
            dispatch(updateQuiz(updated));
            setEditId(null);
          }}
        />
      )}
    </div>
  );
}
