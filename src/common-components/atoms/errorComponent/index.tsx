import type { ReactNode } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

type ErrorComponentProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  message: ReactNode;
  closeLabel?: string;
};

export default function ErrorComponent({
  open,
  onClose,
  title,
  message,
  closeLabel = 'OK',
}: ErrorComponentProps) {
  return (
      <Dialog
        className="error-dialog"
        open={open}
        onClose={onClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle className="error-dialog__title" id="alert-dialog-title">
          {title}
        </DialogTitle>
        <DialogContent>
          <DialogContentText className="error-dialog__message" id="alert-dialog-description">
            {message}
          </DialogContentText>
        </DialogContent>
        <DialogActions className="error-dialog__actions">
          <Button className="error-dialog__button" onClick={onClose} variant="contained">{closeLabel}</Button>
        </DialogActions>
      </Dialog>
  );
}
