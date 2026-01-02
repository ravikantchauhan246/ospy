import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  CircularProgress,
  Grid,
  Paper,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Add as AddIcon,
  Refresh as RefreshIcon,
  Speed as SpeedIcon,
  TrendingUp as TrendingUpIcon,
  Web as WebIcon,
} from '@mui/icons-material';
import { WebsiteCard } from './WebsiteCardNew';
import { WebsiteForm } from './WebsiteForm';
import { websiteApi } from '../services/api';
import { Website, WebsiteStats, WebsiteFormData } from '../types';

export const HomePage: React.FC = () => {
  const [websites, setWebsites] = useState<Website[]>([]);
  const [stats, setStats] = useState<WebsiteStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingWebsite, setEditingWebsite] = useState<Website | null>(null);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error' | 'info';
  }>({
    open: false,
    message: '',
    severity: 'info',
  });

  const loadData = async () => {
    try {
      const [websiteData, statsData] = await Promise.all([
        websiteApi.getWebsites(),
        websiteApi.getStats(),
      ]);
      setWebsites(websiteData);
      setStats(statsData);
    } catch (error) {
      showSnackbar('Failed to load data', 'error');
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const showSnackbar = (
    message: string,
    severity: 'success' | 'error' | 'info'
  ) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const handleAddClick = () => {
    setEditingWebsite(null);
    setFormOpen(true);
  };

  const handleEditClick = (website: Website) => {
    setEditingWebsite(website);
    setFormOpen(true);
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditingWebsite(null);
  };

  const handleFormSubmit = async (data: WebsiteFormData) => {
    try {
      if (editingWebsite) {
        await websiteApi.updateWebsite(editingWebsite.id, data);
        showSnackbar('Website updated successfully', 'success');
      } else {
        await websiteApi.addWebsite(data);
        showSnackbar('Website added successfully', 'success');
      }
      handleFormClose();
      
      // Reload configuration
      try {
        await websiteApi.reloadConfig();
        showSnackbar('Configuration reloaded - monitoring updated!', 'info');
      } catch (reloadError) {
        console.error('Failed to reload config:', reloadError);
        showSnackbar('Saved, but reload failed. Please restart backend manually.', 'error');
      }
      
      loadData();
    } catch (error) {
      showSnackbar(
        `Failed to ${editingWebsite ? 'update' : 'add'} website`,
        'error'
      );
      console.error('Error submitting form:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this website?')) {
      return;
    }

    try {
      await websiteApi.deleteWebsite(id);
      showSnackbar('Website deleted successfully', 'success');
      
      try {
        await websiteApi.reloadConfig();
        showSnackbar('Configuration reloaded - monitoring updated!', 'info');
      } catch (reloadError) {
        console.error('Failed to reload config:', reloadError);
        showSnackbar('Deleted, but reload failed. Please restart backend manually.', 'error');
      }
      
      loadData();
    } catch (error) {
      showSnackbar('Failed to delete website', 'error');
      console.error('Error deleting website:', error);
    }
  };

  const getStatsForWebsite = (websiteName: string): WebsiteStats | undefined => {
    return stats.find((s) => s.website_name === websiteName);
  };

  // Calculate overview stats
  const totalWebsites = websites.length;
  const operationalWebsites = stats.filter((s) => s.last_status === 'UP').length;
  const avgUptime = stats.length > 0
    ? stats.reduce((acc, s) => acc + s.uptime_percent, 0) / stats.length
    : 0;
  const avgResponseTime = stats.length > 0
    ? stats.reduce((acc, s) => acc + s.avg_response_time, 0) / stats.length
    : 0;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
          borderBottom: '1px solid rgba(51, 65, 85, 0.5)',
          py: 4,
          px: 2,
        }}
      >
        <Container maxWidth="lg">
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Box display="flex" alignItems="center" gap={2}>
              <img 
                src="/image.png" 
                alt="Ospy Logo" 
                style={{ 
                  height: '60px', 
                  width: 'auto',
                  objectFit: 'contain'
                }} 
              />
            </Box>
            <Box display="flex" gap={2}>
              <Button
                startIcon={<RefreshIcon />}
                onClick={loadData}
                sx={{
                  color: 'rgba(148, 163, 184, 0.8)',
                  borderColor: 'rgba(51, 65, 85, 0.5)',
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.05)',
                    borderColor: 'rgba(148, 163, 184, 0.3)',
                  },
                }}
                variant="outlined"
              >
                Refresh
              </Button>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddClick}
                sx={{
                  background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                  fontWeight: 600,
                  px: 3,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                  },
                }}
              >
                Add Website
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Overview Stats */}
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              sx={{
                p: 2.5,
                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)',
                border: '1px solid rgba(59, 130, 246, 0.2)',
                borderRadius: 3,
              }}
            >
              <Box display="flex" alignItems="center" gap={2}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <WebIcon sx={{ color: 'white', fontSize: 24 }} />
                </Box>
                <Box>
                  <Typography sx={{ color: 'rgba(148, 163, 184, 0.7)', fontSize: '0.8rem' }}>
                    Total Websites
                  </Typography>
                  <Typography sx={{ color: 'white', fontSize: '1.75rem', fontWeight: 700 }}>
                    {totalWebsites}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper
              sx={{
                p: 2.5,
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                borderRadius: 3,
              }}
            >
              <Box display="flex" alignItems="center" gap={2}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <TrendingUpIcon sx={{ color: 'white', fontSize: 24 }} />
                </Box>
                <Box>
                  <Typography sx={{ color: 'rgba(148, 163, 184, 0.7)', fontSize: '0.8rem' }}>
                    Operational
                  </Typography>
                  <Typography sx={{ color: '#10b981', fontSize: '1.75rem', fontWeight: 700 }}>
                    {operationalWebsites}/{totalWebsites}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper
              sx={{
                p: 2.5,
                background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(168, 85, 247, 0.05) 100%)',
                border: '1px solid rgba(168, 85, 247, 0.2)',
                borderRadius: 3,
              }}
            >
              <Box display="flex" alignItems="center" gap={2}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #a855f7 0%, #9333ea 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <TrendingUpIcon sx={{ color: 'white', fontSize: 24 }} />
                </Box>
                <Box>
                  <Typography sx={{ color: 'rgba(148, 163, 184, 0.7)', fontSize: '0.8rem' }}>
                    Avg Uptime
                  </Typography>
                  <Typography sx={{ color: '#a855f7', fontSize: '1.75rem', fontWeight: 700 }}>
                    {avgUptime.toFixed(1)}%
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper
              sx={{
                p: 2.5,
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(245, 158, 11, 0.05) 100%)',
                border: '1px solid rgba(245, 158, 11, 0.2)',
                borderRadius: 3,
              }}
            >
              <Box display="flex" alignItems="center" gap={2}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SpeedIcon sx={{ color: 'white', fontSize: 24 }} />
                </Box>
                <Box>
                  <Typography sx={{ color: 'rgba(148, 163, 184, 0.7)', fontSize: '0.8rem' }}>
                    Avg Response
                  </Typography>
                  <Typography sx={{ color: '#f59e0b', fontSize: '1.75rem', fontWeight: 700 }}>
                    {Math.round(avgResponseTime)}ms
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {/* Section Title */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography
            variant="h5"
            sx={{ color: 'white', fontWeight: 600 }}
          >
            Monitored Websites
          </Typography>
          <Typography sx={{ color: 'rgba(148, 163, 184, 0.6)', fontSize: '0.85rem' }}>
            Click on a card to view detailed metrics
          </Typography>
        </Box>

        {/* Website Cards */}
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="300px">
            <CircularProgress sx={{ color: '#3b82f6' }} />
          </Box>
        ) : websites.length === 0 ? (
          <Paper
            sx={{
              p: 6,
              textAlign: 'center',
              background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
              border: '1px solid rgba(51, 65, 85, 0.5)',
              borderRadius: 3,
            }}
          >
            <WebIcon sx={{ fontSize: 64, color: 'rgba(148, 163, 184, 0.3)', mb: 2 }} />
            <Typography sx={{ color: 'rgba(148, 163, 184, 0.7)', mb: 2 }}>
              No websites configured yet
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAddClick}
              sx={{
                background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              }}
            >
              Add Your First Website
            </Button>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {websites.map((website) => (
              <Grid item xs={12} sm={6} md={4} key={website.id}>
                <WebsiteCard
                  website={website}
                  stats={getStatsForWebsite(website.name)}
                  onEdit={handleEditClick}
                  onDelete={handleDelete}
                />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>

      <WebsiteForm
        open={formOpen}
        website={editingWebsite}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};
