// src/components/Alert/Alert.jsx
import React from 'react';
import { Snackbar, Alert as MuiAlert } from '@mui/material';
import { useAppContext } from '../../contexts/AppContext'; // ← Debe importar de AppContext.jsx, NO de useAppContext.js

const Alert = () => {
  const { state, dispatch } = useAppContext();
  const { alert } = state;

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    dispatch({ type: 'HIDE_ALERT' });
  };

  return (
    <Snackbar
      open={alert.open}
      autoHideDuration={6000}
      onClose={handleClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <MuiAlert
        onClose={handleClose}
        severity={alert.severity}
        variant="filled"
        sx={{ width: '100%' }}
      >
        {alert.message}
      </MuiAlert>
    </Snackbar>
  );
};

export default Alert;