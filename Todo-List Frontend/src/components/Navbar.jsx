import { AppBar, Avatar, Box, Button, Container, Stack, Toolbar, Typography } from '@mui/material';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import LogoutIcon from '@mui/icons-material/Logout';

export default function Navbar({ user, onLogout }) {
  const initial = user?.username ? user.username.charAt(0).toUpperCase() : 'U';

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{
        borderBottom: '1px solid #ddd5c7',
        bgcolor: 'rgba(255, 253, 249, 0.94)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 0.75 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: '8px',
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <TaskAltIcon fontSize="small" />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={700} lineHeight={1.15} sx={{ fontSize: '1.15rem' }}>
                TaskFlow
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
                Personal Task Ledger
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={2} alignItems="center">
            <Stack direction="row" spacing={1} alignItems="center" sx={{ display: { xs: 'none', sm: 'flex' } }}>
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: '#e9e2d4',
                  color: 'primary.main',
                  fontSize: 13,
                  fontWeight: 700,
                  border: '1px solid #d4cab9',
                }}
              >
                {initial}
              </Avatar>
              <Typography variant="body2" fontWeight={600}>
                {user?.username || 'User'}
              </Typography>
            </Stack>
            <Button
              variant="outlined"
              color="inherit"
              size="small"
              startIcon={<LogoutIcon fontSize="small" />}
              onClick={onLogout}
              sx={{ borderColor: '#d4cab9', color: 'text.primary' }}
            >
              Logout
            </Button>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
