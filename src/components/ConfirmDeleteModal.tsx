import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface Props {
  open: boolean;
  onYes: () => void;
  onNo: () => void;
}

export default function ConfirmDeleteModal({ open, onYes, onNo }: Props) {
  return (
    <Dialog open={open} onClose={onNo} fullWidth maxWidth="xs">
      <DialogTitle sx={{ fontSize: 16, fontWeight: 700, pr: 6 }}>
        Are you sure you want to Delete
        <IconButton
          aria-label="close"
          size="small"
          onClick={onNo}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2">
          Deleting this file will result in loosing the file permanently and is
          not recoverable
        </Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: "flex-start", px: 3, pb: 2 }}>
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
