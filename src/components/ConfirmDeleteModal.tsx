import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface Props {
  open: boolean;
  onYes: () => void;
  onNo: () => void;
}

export default function ConfirmDeleteModal({ open, onYes, onNo }: Props) {
  return (
    <Dialog
      open={open}
      onClose={onNo}
      fullWidth
      maxWidth="xs"
      className="delete-modal"
    >
      <DialogTitle className="delete-modal__title">
        Are you sure you want to Delete
        <IconButton
          aria-label="close"
          size="small"
          onClick={onNo}
          className="delete-modal__close"
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <p className="delete-modal__text">
          Deleting this file will result in loosing the file permanently and is
          not recoverable
        </p>
      </DialogContent>
      <DialogActions className="delete-modal__actions">
        <Button size="small" variant="contained" color="error" onClick={onYes}>
          Yes
        </Button>
        <Button size="small" variant="contained" color="error" onClick={onNo}>
          No
        </Button>
      </DialogActions>
    </Dialog>
  );
}
