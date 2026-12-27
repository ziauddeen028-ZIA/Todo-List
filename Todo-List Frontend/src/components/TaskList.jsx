import { Box, Skeleton, Stack, Typography } from '@mui/material';
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import TaskCard from './TaskCard';

export default function TaskList({ tasks, loading, emptyMessage, onToggle, onEdit, onDelete }) {
  if (loading) {
    return (
      <Stack spacing={1.5}>
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} variant="rounded" height={64} sx={{ borderRadius: 2 }} />
        ))}
      </Stack>
    );
  }

  if (tasks.length === 0) {
    return (
      <Box
        sx={{
          py: 8,
          px: 2,
          textAlign: 'center',
          color: 'text.secondary',
          border: '1px dashed #d4cab9',
          borderRadius: 2,
          bgcolor: '#f8f4ec',
        }}
      >
        <InboxOutlinedIcon sx={{ fontSize: 40, color: '#9c9284', mb: 1 }} />
        <Typography variant="h6" fontWeight={600} color="text.primary">
          {emptyMessage}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Tasks you add on the left will appear here.
        </Typography>
      </Box>
    );
  }

  return (
    <Stack spacing={1.5}>
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </Stack>
  );
}
