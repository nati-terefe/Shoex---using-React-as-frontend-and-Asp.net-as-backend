// CheckoutForm.jsx
import React from 'react';
import {
  Button,
  TextField,
  Stack,
  Alert,
  Paper,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import CreditCardIcon from '@mui/icons-material/CreditCard';

const CheckoutForm = () => {
  // State for form fields
  const [cardNumber, setCardNumber] = React.useState('');
  const [expiryDate, setExpiryDate] = React.useState('');
  const [cvc, setCvc] = React.useState('');
  const [country, setCountry] = React.useState('');

  // State for displaying success or error message
  const [message, setMessage] = React.useState(null);

  const handlePayment = () => {
    // Implement your payment logic here
    // For simulation purposes, you can just display a success message
    setMessage('Payment successful!');
  };

  return (
    <Paper
      elevation={3}
      style={{
        padding: '20px',
        maxWidth: '400px',
        margin: 'auto',
        textAlign: 'center',
        marginTop: '50px', // Centering adjustment
      }}
    >
      <Typography variant="h5" component="div" gutterBottom>
        Stripe Payment Element
      </Typography>
      <CreditCardIcon sx={{ fontSize: 64, marginBottom: 2 }} />
      <Stack spacing={2}>
        <TextField
          label="Card Number"
          variant="outlined"
          fullWidth
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
        />
        <Stack direction="row" spacing={2}>
          <TextField
            label="Expiry Date"
            variant="outlined"
            fullWidth
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
          />
          <TextField
            label="CVC"
            variant="outlined"
            fullWidth
            value={cvc}
            onChange={(e) => setCvc(e.target.value)}
          />
        </Stack>
        <FormControl fullWidth variant="outlined">
          <InputLabel id="country-label">Country</InputLabel>
          <Select
            labelId="country-label"
            label="Country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          >
             <MenuItem value="et">Ethiopia</MenuItem>
            <MenuItem value="us">United States</MenuItem>
            <MenuItem value="ca">Canada</MenuItem>
            {/* Add more countries as needed */}
          </Select>
        </FormControl>
        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ backgroundColor: 'purple' }} // Button color adjustment
          onClick={handlePayment}
        >
          Pay Now
        </Button>
      </Stack>

      {message && (
        <Stack sx={{ marginTop: 2 }} spacing={2}>
          <Alert severity="success">{message}</Alert>
        </Stack>
      )}
    </Paper>
  );
};

export default CheckoutForm;
