import React from 'react';
import {
  Alert,
  AlertTitle,
  Box,
  Collapse,
  IconButton,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';

export const RestartNotice: React.FC = () => {
  const [open, setOpen] = React.useState(true);

  return (
    <Box sx={{ mb: 2 }}>
      <Collapse in={open}>
        <Alert
          severity="info"
          action={
            <IconButton
              aria-label="close"
              color="inherit"
              size="small"
              onClick={() => setOpen(false)}
            >
              <CloseIcon fontSize="inherit" />
            </IconButton>
          }
        >
          <AlertTitle>Auto-Reload Enabled</AlertTitle>
          Configuration changes are automatically applied to the monitoring service.
          No restart required!
        </Alert>
      </Collapse>
    </Box>
  );
};
