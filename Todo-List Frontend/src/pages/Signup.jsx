import { useState } from 'react';
import { Link as RouterLink, Navigate, useNavigate } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Card,
  CircularProgress,
  Grid,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !email.trim() || !password) {
      setError('All fields are required.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      await register(username.trim(), email.trim(), password);
      navigate('/login', { replace: true });
    } catch (err) {
      setError(err.response?.data?.msg || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: { xs: 2, sm: 4 },
        bgcolor: 'background.default',
      }}
    >
      <Card sx={{ width: '100%', maxWidth: 900, overflow: 'hidden' }}>
        <Grid container>
          {/* Left Classic Branding Panel */}
          <Grid
            size={{ xs: 12, md: 5 }}
            sx={{
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              p: { xs: 3, md: 5 },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box
                component="img"
                src="/taskflow-logo.jpg"
                alt="TaskFlow logo"
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: '10px',
                  objectFit: 'cover',
                  display: 'block',
                  border: '1px solid rgba(255,253,249,0.25)',
                }}
              />
              <Typography variant="h6" fontWeight={700}>
                TaskFlow
              </Typography>
            </Stack>

            <Box sx={{ my: { xs: 3, md: 6 } }}>
              <Typography variant="h4" fontWeight={700} lineHeight={1.25} sx={{ mb: 2 }}>
                Begin your personal ledger.
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,253,249,0.82)', lineHeight: 1.7 }}>
                Create a free account to keep your tasks organized, focused, and completely private.
              </Typography>
            </Box>

            <Typography variant="caption" sx={{ color: 'rgba(255,253,249,0.65)' }}>
              Simple. Private. Timeless.
            </Typography>
          </Grid>

          {/* Right Form Panel */}
          <Grid size={{ xs: 12, md: 7 }} sx={{ p: { xs: 3, sm: 5 } }}>
            <Stack spacing={3}>
              <Box>
                <Typography variant="h5" fontWeight={700}>
                  Create your account
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  It only takes a moment to get started.
                </Typography>
              </Box>

              {error && <Alert severity="error">{error}</Alert>}

              <Box component="form" onSubmit={handleSubmit} noValidate>
                <Stack spacing={2.5}>
                  <TextField
                    label="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    fullWidth
                    required
                    autoComplete="username"
                    autoFocus
                  />

                  <TextField
                    label="Email address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    fullWidth
                    required
                    autoComplete="email"
                  />

                  <TextField
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    fullWidth
                    required
                    helperText="At least 6 characters"
                    autoComplete="new-password"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword((prev) => !prev)}
                            edge="end"
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    disabled={submitting}
                    sx={{ py: 1.4 }}
                  >
                    {submitting ? <CircularProgress size={22} color="inherit" /> : 'Sign Up'}
                  </Button>
                </Stack>
              </Box>

              <Typography variant="body2" color="text.secondary">
                Already have an account?{' '}
                <Link component={RouterLink} to="/login" fontWeight={600} underline="hover">
                  Sign in
                </Link>
              </Typography>
            </Stack>
          </Grid>
        </Grid>
      </Card>
    </Box>
  );
}
