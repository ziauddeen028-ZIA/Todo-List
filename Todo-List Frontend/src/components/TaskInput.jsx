import { Button, Card, CardContent, Stack, TextField } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';

export default function TaskInput({
  value,
  onChange,
  onSubmit,
  error,
  isEditing,
  onCancelEdit,
  submitting,
}) {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <Card>
      <CardContent sx={{ p: { xs: 2, sm: 2.5 }, '&:last-child': { pb: { xs: 2, sm: 2.5 } } }}>
        <Stack
          component="form"
          onSubmit={handleFormSubmit}
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          alignItems={{ xs: 'stretch', sm: 'flex-start' }}
        >
          <TextField
            fullWidth
            size="medium"
            placeholder={isEditing ? 'Update your task...' : 'What needs to be done?'}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            error={Boolean(error)}
            helperText={error || ''}
            inputProps={{ 'aria-label': 'Task input' }}
          />
          <Stack direction="row" spacing={1} sx={{ flexShrink: 0 }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={submitting}
              startIcon={isEditing ? <SaveIcon /> : <AddIcon />}
              sx={{ height: 56, px: 3, whiteSpace: 'nowrap', flex: { xs: 1, sm: 'none' } }}
            >
              {isEditing ? 'Update' : 'Add Task'}
            </Button>
            {isEditing && (
              <Button
                variant="outlined"
                color="inherit"
                size="large"
                onClick={onCancelEdit}
                startIcon={<CloseIcon />}
                sx={{ height: 56, borderColor: '#cbd5e1' }}
              >
                Cancel
              </Button>
            )}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
