import { useState } from "react";
import {
  Box,
  Button,
  Container,
  IconButton,
  Link,
  Paper,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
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
    <Container maxWidth="md" sx={{ mt: 6, mb: 6 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 3,
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          My Quizes
        </Typography>
        <Button variant="contained" onClick={() => navigate("/create-quiz")}>
          Create New Quiz
        </Button>
      </Box>

      <TableContainer component={Paper} elevation={0}>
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
                <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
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
                    color="inherit"
                    onClick={() => setEditId(quiz.id)}
                  >
                    {quiz.title}
                  </Link>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Typography variant="caption" sx={{ minWidth: 50 }}>
                      {quiz.status}
                    </Typography>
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
                  </Box>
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
    </Container>
  );
}
