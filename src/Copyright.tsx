import * as React from 'react';
import Typography from '@mui/material/Typography';
import MuiLink from '@mui/material/Link';

export default function Copyright() {
  return (
    <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
      {'Copyright ©'}
      {new Date().getFullYear()}
      {' '}
      KaguraSumizirou Inc.
    </Typography>
  );
}