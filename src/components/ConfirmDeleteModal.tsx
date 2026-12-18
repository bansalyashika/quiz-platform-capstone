import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";

interface Props {
  open: boolean;
  onYes: () => void;
  onNo: () => void;
  quizTitle: string;
}

export default function ConfirmDeleteModal({ open, onYes, onNo, quizTitle }: Props) {
  return (
    <Dialog
      open={open}
      onClose={onNo}
      className="delete-modal"
      slotProps={{
        paper: { className: "delete-modal__paper" },
        backdrop: { className: "delete-modal__backdrop" },
      }}
      aria-labelledby="delete-modal-title"
    >
      <IconButton
        aria-label="Close"
        onClick={onNo}
        className="delete-modal__close"
      >
        <CloseIcon />
      </IconButton>
      <DialogContent className="delete-modal__content">
        <span className="delete-modal__icon" aria-hidden="true">
          <DeleteOutlinedIcon />
        </span>
        <DialogTitle id="delete-modal-title" className="delete-modal__title">
          Delete this quiz?
        </DialogTitle>
        <p className="delete-modal__text">
          <strong>{quizTitle}</strong> will be permanently deleted. This can't
          be undone.
        </p>
      </DialogContent>
      <DialogActions className="delete-modal__actions">
        <Button className="delete-modal__cancel" onClick={onNo}>
          Cancel
        </Button>
        <Button
          className="delete-modal__confirm"
          variant="contained"
          color="error"
          onClick={onYes}
        >
          Delete quiz
        </Button>
      </DialogActions>
    </Dialog>
  );
}
