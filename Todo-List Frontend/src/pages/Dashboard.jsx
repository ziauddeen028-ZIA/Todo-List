import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert, Box, Card, CardContent, Container, Divider, Grid, Snackbar, Stack, Typography } from '@mui/material';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import StatsCards from '../components/StatsCards';
import TaskInput from '../components/TaskInput';
import FilterBar from '../components/FilterBar';
import TaskList from '../components/TaskList';
import ConfirmDialog from '../components/ConfirmDialog';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [taskText, setTaskText] = useState('');
  const [inputError, setInputError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('all');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });

  const showToast = (message, severity = 'success') => {
    setToast({ open: true, message, severity });
  };

  const fetchTodos = useCallback(async () => {
    try {
      const response = await api.get('/todos');
      setTasks(response.data);
    } catch (error) {
      if (error.response?.status !== 401) {
        showToast(error.response?.data?.message || 'Failed to load tasks.', 'error');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const handleSubmit = async () => {
    const trimmed = taskText.trim();
    if (!trimmed) {
      setInputError("Task can't be empty.");
      return;
    }

    setSubmitting(true);
    try {
      if (editingId) {
        await api.put(`/todos/${editingId}`, { task: trimmed });
        showToast('Task updated.');
      } else {
        await api.post('/todos', { task: trimmed, completed: false });
        showToast('Task added.');
      }
      setTaskText('');
      setEditingId(null);
      setInputError('');
      await fetchTodos();
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to save task.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (task) => {
    setTaskText(task.task);
    setEditingId(task._id);
    setInputError('');
  };

  const handleCancelEdit = () => {
    setTaskText('');
    setEditingId(null);
    setInputError('');
  };

  const handleToggle = async (task) => {
    try {
      await api.put(`/todos/${task._id}`, { completed: !task.completed });
      await fetchTodos();
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to update task.', 'error');
    }
  };

  const handleDelete = async (task) => {
    try {
      await api.delete(`/todos/${task._id}`);
      if (editingId === task._id) {
        handleCancelEdit();
      }
      showToast('Task deleted.');
      await fetchTodos();
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to delete task.', 'error');
    }
  };

  const handleClearAll = async () => {
    setConfirmOpen(false);
    try {
      await api.delete('/todos');
      handleCancelEdit();
      showToast('All tasks cleared.');
      await fetchTodos();
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to clear tasks.', 'error');
    }
  };

  const completedCount = useMemo(() => tasks.filter((t) => t.completed).length, [tasks]);
  const activeCount = tasks.length - completedCount;

  const filteredTasks = useMemo(() => {
    if (filter === 'complete') return tasks.filter((t) => t.completed);
    if (filter === 'incomplete') return tasks.filter((t) => !t.completed);
    return tasks;
  }, [tasks, filter]);

  const emptyMessage =
    filter === 'complete'
      ? 'No completed tasks yet'
      : filter === 'incomplete'
        ? 'No active tasks'
        : 'Your ledger is empty';

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', pb: 6 }}>
      <Navbar user={user} onLogout={handleLogout} />

      <Container maxWidth="lg" sx={{ pt: { xs: 3, md: 5 } }}>
        <Grid container spacing={3.5} alignItems="flex-start">
          {/* Left Column: Greeting, Summary Stats, Quick Add */}
          <Grid size={{ xs: 12, md: 4.5 }}>
            <Stack spacing={3} sx={{ position: { md: 'sticky' }, top: { md: 88 } }}>
              <Box>
                <Typography variant="overline" color="secondary.main" fontWeight={700} letterSpacing="0.1em">
                  Overview
                </Typography>
                <Typography variant="h4" fontWeight={700} sx={{ mt: 0.5, fontSize: { xs: '1.75rem', sm: '2.1rem' } }}>
                  Good day, {user?.username || 'there'}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
                  Keep your day deliberate, calm, and well-ordered.
                </Typography>
              </Box>

              <StatsCards total={tasks.length} active={activeCount} completed={completedCount} />

              <Box>
                <Typography variant="subtitle2" color="text.secondary" fontWeight={600} sx={{ mb: 1, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {editingId ? 'Edit Entry' : 'New Entry'}
                </Typography>
                <TaskInput
                  value={taskText}
                  onChange={(val) => {
                    setTaskText(val);
                    if (inputError) setInputError('');
                  }}
                  onSubmit={handleSubmit}
                  error={inputError}
                  isEditing={Boolean(editingId)}
                  onCancelEdit={handleCancelEdit}
                  submitting={submitting}
                />
              </Box>
            </Stack>
          </Grid>

          {/* Right Column: Filter Bar & Task Ledger */}
          <Grid size={{ xs: 12, md: 7.5 }}>
            <Card sx={{ minHeight: { md: 520 } }}>
              <CardContent sx={{ p: { xs: 2, sm: 3.5 } }}>
                <Stack spacing={2.5}>
                  <Box
                    sx={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      columnGap: 2,
                      rowGap: 0.5,
                    }}
                  >
                    <Typography variant="h5" fontWeight={700}>
                      Task Ledger
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
                      {filteredTasks.length} {filteredTasks.length === 1 ? 'item' : 'items'} shown
                    </Typography>
                  </Box>

                  <Divider />

                  <FilterBar
                    filter={filter}
                    onFilterChange={setFilter}
                    onClearAll={() => setConfirmOpen(true)}
                    hasTasks={tasks.length > 0}
                  />

                  <TaskList
                    tasks={filteredTasks}
                    loading={loading}
                    emptyMessage={emptyMessage}
                    onToggle={handleToggle}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      <ConfirmDialog
        open={confirmOpen}
        title="Clear all tasks?"
        message="This will permanently delete all of your tasks. This action cannot be undone."
        confirmText="Clear All"
        onConfirm={handleClearAll}
        onCancel={() => setConfirmOpen(false)}
      />

      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={toast.severity}
          variant="filled"
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
