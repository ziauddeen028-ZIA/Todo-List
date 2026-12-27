import { Checkbox, IconButton, Paper, Stack, Tooltip, Typography } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  return (
    <Paper
      elevation={0}
      sx={{
        px: { xs: 1.5, sm: 2 },
        py: 1.25,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 1.5,
        border: '1px solid #e2dacd',
        borderRadius: '10px',
        bgcolor: task.completed ? '#f4efe6' : '#fffdf9',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease',
        '&:hover': {
          transform: 'translateY(-1px)',
          borderColor: '#bfb4a2',
          boxShadow: '0 4px 14px rgba(31, 29, 26, 0.06)',
        },
      }}
    >
      <Stack direction="row" spacing={1.25} alignItems="center" sx={{ minWidth: 0, flex: 1 }}>
        <Checkbox
          checked={Boolean(task.completed)}
          onChange={() => onToggle(task)}
          color="primary"
          sx={{ p: 0.5, flexShrink: 0 }}
          inputProps={{ 'aria-label': `Mark "${task.task}" as completed` }}
        />
        <Typography
          variant="body1"
          sx={{
            m: 0,
            lineHeight: 1.35,
            wordBreak: 'break-word',
            textDecoration: task.completed ? 'line-through' : 'none',
            color: task.completed ? 'text.secondary' : 'text.primary',
            fontWeight: 500,
          }}
        >
          {task.task}
        </Typography>
      </Stack>

      <Stack direction="row" spacing={0.5} sx={{ flexShrink: 0 }}>
        <Tooltip title="Edit task">
          <IconButton
            size="small"
            color="primary"
            onClick={() => onEdit(task)}
            aria-label={`Edit "${task.task}"`}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete task">
          <IconButton
            size="small"
            color="error"
            onClick={() => onDelete(task)}
            aria-label={`Delete "${task.task}"`}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>
    </Paper>
  );
}
