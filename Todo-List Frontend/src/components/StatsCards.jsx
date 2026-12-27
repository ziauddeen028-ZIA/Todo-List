import { Card, CardContent, Grid, Stack, Typography } from '@mui/material';
import ChecklistIcon from '@mui/icons-material/Checklist';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

export default function StatsCards({ total, active, completed }) {
  const items = [
    {
      label: 'Total',
      value: total,
      icon: <ChecklistIcon fontSize="small" sx={{ color: 'primary.main' }} />,
      bg: '#ebf1ee',
    },
    {
      label: 'Active',
      value: active,
      icon: <PendingActionsIcon fontSize="small" sx={{ color: 'secondary.main' }} />,
      bg: '#f7efe3',
    },
    {
      label: 'Done',
      value: completed,
      icon: <TaskAltIcon fontSize="small" sx={{ color: 'primary.main' }} />,
      bg: '#ebf1ee',
    },
  ];

  return (
    <Grid container spacing={1.5}>
      {items.map((item) => (
        <Grid size={{ xs: 4 }} key={item.label}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 1.75, '&:last-child': { pb: 1.75 } }}>
              <Stack spacing={0.5} alignItems="flex-start">
                <Stack direction="row" spacing={0.75} alignItems="center" justifyContent="space-between" width="100%">
                  <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {item.label}
                  </Typography>
                  {item.icon}
                </Stack>
                <Typography variant="h4" fontWeight={700} color="text.primary">
                  {item.value}
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
