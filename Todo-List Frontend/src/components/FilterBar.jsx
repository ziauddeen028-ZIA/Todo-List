import { Box, Button, Chip, Stack } from '@mui/material';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';

export default function FilterBar({ filter, onFilterChange, onClearAll, hasTasks }) {
  const filters = [
    { id: 'all', label: 'All' },
    { id: 'incomplete', label: 'Active' },
    { id: 'complete', label: 'Completed' },
  ];

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', sm: 'center' },
        gap: 1.5,
      }}
    >
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {filters.map((item) => {
          const active = filter === item.id;
          return (
            <Chip
              key={item.id}
              label={item.label}
              onClick={() => onFilterChange(item.id)}
              color={active ? 'primary' : 'default'}
              variant={active ? 'filled' : 'outlined'}
              sx={{
                fontWeight: 600,
                px: 0.5,
                cursor: 'pointer',
              }}
            />
          );
        })}
      </Stack>

      <Button
        color="error"
        size="small"
        variant="text"
        startIcon={<DeleteSweepIcon />}
        onClick={onClearAll}
        disabled={!hasTasks}
        sx={{ whiteSpace: 'nowrap', flexShrink: 0, alignSelf: { xs: 'flex-end', sm: 'center' } }}
      >
        Clear All
      </Button>
    </Box>
  );
}
