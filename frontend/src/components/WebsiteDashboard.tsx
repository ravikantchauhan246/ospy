import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Paper,
  Grid,
  IconButton,
  Chip,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Tooltip,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Speed as SpeedIcon,
  TrendingUp as TrendingUpIcon,
  Timer as TimerIcon,
  Refresh as RefreshIcon,
  Assessment as AssessmentIcon,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { websiteApi } from '../services/api';
import { WebsiteStats, MonitorLog } from '../types';

export const WebsiteDashboard: React.FC = () => {
  const { websiteName } = useParams<{ websiteName: string }>();
  const navigate = useNavigate();
  const decodedName = decodeURIComponent(websiteName || '');
  
  const [stats, setStats] = useState<WebsiteStats | null>(null);
  const [logs, setLogs] = useState<MonitorLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const [allStats, logData] = await Promise.all([
        websiteApi.getStats(),
        websiteApi.getLogs(decodedName, 100),
      ]);
      
      const websiteStats = allStats.find(s => s.website_name === decodedName);
      setStats(websiteStats || null);
      setLogs(logData || []);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, [decodedName]);

  const handleRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const isUp = stats?.last_status === 'UP';
  const uptimePercent = stats?.uptime_percent || 0;
  const avgResponseTime = stats?.avg_response_time || 0;

  // Prepare chart data from logs
  const chartData = [...logs]
    .reverse()
    .map((log, index) => ({
      index,
      time: new Date(log.timestamp).toLocaleTimeString(),
      responseTime: log.response_time / 1000, // Convert to ms
      status: log.is_up ? 1 : 0,
    }));

  const getUptimeColor = (uptime: number) => {
    if (uptime >= 99) return '#10b981';
    if (uptime >= 95) return '#f59e0b';
    return '#ef4444';
  };

  const getResponseTimeColor = (time: number) => {
    if (time < 200) return '#10b981';
    if (time < 500) return '#f59e0b';
    return '#ef4444';
  };

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <CircularProgress sx={{ color: '#3b82f6' }} />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        pb: 4,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
          borderBottom: '1px solid rgba(51, 65, 85, 0.5)',
          py: 3,
          px: 2,
          mb: 4,
        }}
      >
        <Container maxWidth="lg">
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box display="flex" alignItems="center" gap={2}>
              <IconButton
                onClick={() => navigate('/')}
                sx={{
                  color: 'rgba(148, 163, 184, 0.8)',
                  '&:hover': { color: 'white', bgcolor: 'rgba(255,255,255,0.1)' },
                }}
              >
                <ArrowBackIcon />
              </IconButton>
              <Box>
                <Box display="flex" alignItems="center" gap={2}>
                  <Typography
                    variant="h4"
                    sx={{ color: 'white', fontWeight: 700 }}
                  >
                    {decodedName}
                  </Typography>
                  <Chip
                    icon={isUp ? <CheckCircleIcon /> : <ErrorIcon />}
                    label={isUp ? 'Operational' : 'Down'}
                    sx={{
                      bgcolor: isUp ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                      color: isUp ? '#10b981' : '#ef4444',
                      fontWeight: 600,
                      '& .MuiChip-icon': { color: isUp ? '#10b981' : '#ef4444' },
                    }}
                  />
                </Box>
                <Typography sx={{ color: 'rgba(148, 163, 184, 0.7)', mt: 0.5 }}>
                  {stats?.url}
                </Typography>
              </Box>
            </Box>
            <Button
              startIcon={refreshing ? <CircularProgress size={16} sx={{ color: 'inherit' }} /> : <RefreshIcon />}
              onClick={handleRefresh}
              disabled={refreshing}
              sx={{
                color: 'rgba(148, 163, 184, 0.8)',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' },
              }}
            >
              Refresh
            </Button>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg">
        {/* Stats Cards */}
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              sx={{
                p: 3,
                background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                border: '1px solid rgba(51, 65, 85, 0.5)',
                borderRadius: 3,
              }}
            >
              <Box display="flex" alignItems="center" gap={1.5} mb={1}>
                <TrendingUpIcon sx={{ color: getUptimeColor(uptimePercent), fontSize: 24 }} />
                <Typography sx={{ color: 'rgba(148, 163, 184, 0.7)', fontSize: '0.85rem' }}>
                  Uptime (24h)
                </Typography>
              </Box>
              <Typography sx={{ fontSize: '2.5rem', fontWeight: 700, color: getUptimeColor(uptimePercent) }}>
                {uptimePercent.toFixed(2)}%
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper
              sx={{
                p: 3,
                background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                border: '1px solid rgba(51, 65, 85, 0.5)',
                borderRadius: 3,
              }}
            >
              <Box display="flex" alignItems="center" gap={1.5} mb={1}>
                <SpeedIcon sx={{ color: getResponseTimeColor(avgResponseTime), fontSize: 24 }} />
                <Typography sx={{ color: 'rgba(148, 163, 184, 0.7)', fontSize: '0.85rem' }}>
                  Avg Response
                </Typography>
              </Box>
              <Typography sx={{ fontSize: '2.5rem', fontWeight: 700, color: getResponseTimeColor(avgResponseTime) }}>
                {avgResponseTime < 1000 ? `${Math.round(avgResponseTime)}ms` : `${(avgResponseTime / 1000).toFixed(1)}s`}
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper
              sx={{
                p: 3,
                background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                border: '1px solid rgba(51, 65, 85, 0.5)',
                borderRadius: 3,
              }}
            >
              <Box display="flex" alignItems="center" gap={1.5} mb={1}>
                <AssessmentIcon sx={{ color: '#3b82f6', fontSize: 24 }} />
                <Typography sx={{ color: 'rgba(148, 163, 184, 0.7)', fontSize: '0.85rem' }}>
                  Total Checks
                </Typography>
              </Box>
              <Typography sx={{ fontSize: '2.5rem', fontWeight: 700, color: '#3b82f6' }}>
                {stats?.total_checks || 0}
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper
              sx={{
                p: 3,
                background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                border: '1px solid rgba(51, 65, 85, 0.5)',
                borderRadius: 3,
              }}
            >
              <Box display="flex" alignItems="center" gap={1.5} mb={1}>
                <TimerIcon sx={{ color: '#a855f7', fontSize: 24 }} />
                <Typography sx={{ color: 'rgba(148, 163, 184, 0.7)', fontSize: '0.85rem' }}>
                  Last Check
                </Typography>
              </Box>
              <Typography sx={{ fontSize: '1.5rem', fontWeight: 700, color: '#a855f7' }}>
                {stats?.last_check ? new Date(stats.last_check).toLocaleTimeString() : 'N/A'}
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Response Time Chart */}
        <Paper
          sx={{
            p: 3,
            mb: 4,
            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
            border: '1px solid rgba(51, 65, 85, 0.5)',
            borderRadius: 3,
          }}
        >
          <Typography sx={{ color: 'white', fontWeight: 600, mb: 3, fontSize: '1.1rem' }}>
            Response Time History
          </Typography>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorResponseTime" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(51, 65, 85, 0.5)" />
                <XAxis
                  dataKey="time"
                  stroke="rgba(148, 163, 184, 0.5)"
                  tick={{ fill: 'rgba(148, 163, 184, 0.7)', fontSize: 11 }}
                  tickLine={{ stroke: 'rgba(51, 65, 85, 0.5)' }}
                />
                <YAxis
                  stroke="rgba(148, 163, 184, 0.5)"
                  tick={{ fill: 'rgba(148, 163, 184, 0.7)', fontSize: 11 }}
                  tickLine={{ stroke: 'rgba(51, 65, 85, 0.5)' }}
                  label={{
                    value: 'ms',
                    angle: -90,
                    position: 'insideLeft',
                    fill: 'rgba(148, 163, 184, 0.7)',
                  }}
                />
                <RechartsTooltip
                  contentStyle={{
                    background: '#1e293b',
                    border: '1px solid rgba(51, 65, 85, 0.8)',
                    borderRadius: 8,
                    color: 'white',
                  }}
                  labelStyle={{ color: 'rgba(148, 163, 184, 0.8)' }}
                />
                <Area
                  type="monotone"
                  dataKey="responseTime"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorResponseTime)"
                  name="Response Time"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <Box
              sx={{
                height: 300,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography sx={{ color: 'rgba(148, 163, 184, 0.5)' }}>
                No data available yet
              </Typography>
            </Box>
          )}
        </Paper>

        {/* Recent Logs Table */}
        <Paper
          sx={{
            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
            border: '1px solid rgba(51, 65, 85, 0.5)',
            borderRadius: 3,
            overflow: 'hidden',
          }}
        >
          <Box sx={{ p: 3, borderBottom: '1px solid rgba(51, 65, 85, 0.5)' }}>
            <Typography sx={{ color: 'white', fontWeight: 600, fontSize: '1.1rem' }}>
              Recent Checks
            </Typography>
          </Box>
          <TableContainer sx={{ maxHeight: 400 }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ bgcolor: '#1e293b', color: 'rgba(148, 163, 184, 0.8)', borderBottom: '1px solid rgba(51, 65, 85, 0.5)', fontWeight: 600 }}>
                    Status
                  </TableCell>
                  <TableCell sx={{ bgcolor: '#1e293b', color: 'rgba(148, 163, 184, 0.8)', borderBottom: '1px solid rgba(51, 65, 85, 0.5)', fontWeight: 600 }}>
                    Response Time
                  </TableCell>
                  <TableCell sx={{ bgcolor: '#1e293b', color: 'rgba(148, 163, 184, 0.8)', borderBottom: '1px solid rgba(51, 65, 85, 0.5)', fontWeight: 600 }}>
                    HTTP Status
                  </TableCell>
                  <TableCell sx={{ bgcolor: '#1e293b', color: 'rgba(148, 163, 184, 0.8)', borderBottom: '1px solid rgba(51, 65, 85, 0.5)', fontWeight: 600 }}>
                    Message
                  </TableCell>
                  <TableCell sx={{ bgcolor: '#1e293b', color: 'rgba(148, 163, 184, 0.8)', borderBottom: '1px solid rgba(51, 65, 85, 0.5)', fontWeight: 600 }}>
                    Timestamp
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {logs.map((log) => (
                  <TableRow
                    key={log.id}
                    sx={{
                      '&:hover': { bgcolor: 'rgba(51, 65, 85, 0.3)' },
                    }}
                  >
                    <TableCell sx={{ color: 'white', borderBottom: '1px solid rgba(51, 65, 85, 0.3)' }}>
                      <Box display="flex" alignItems="center" gap={1}>
                        {log.is_up ? (
                          <CheckCircleIcon sx={{ color: '#10b981', fontSize: 18 }} />
                        ) : (
                          <ErrorIcon sx={{ color: '#ef4444', fontSize: 18 }} />
                        )}
                        <Typography sx={{ color: log.is_up ? '#10b981' : '#ef4444', fontWeight: 500 }}>
                          {log.is_up ? 'UP' : 'DOWN'}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ color: 'rgba(148, 163, 184, 0.9)', borderBottom: '1px solid rgba(51, 65, 85, 0.3)' }}>
                      {(log.response_time / 1000).toFixed(0)}ms
                    </TableCell>
                    <TableCell sx={{ borderBottom: '1px solid rgba(51, 65, 85, 0.3)' }}>
                      <Chip
                        label={log.status}
                        size="small"
                        sx={{
                          bgcolor: log.status >= 200 && log.status < 300
                            ? 'rgba(16, 185, 129, 0.15)'
                            : 'rgba(239, 68, 68, 0.15)',
                          color: log.status >= 200 && log.status < 300 ? '#10b981' : '#ef4444',
                          fontWeight: 500,
                          fontSize: '0.75rem',
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ color: 'rgba(148, 163, 184, 0.7)', borderBottom: '1px solid rgba(51, 65, 85, 0.3)', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {log.message || '-'}
                    </TableCell>
                    <TableCell sx={{ color: 'rgba(148, 163, 184, 0.7)', borderBottom: '1px solid rgba(51, 65, 85, 0.3)' }}>
                      {new Date(log.timestamp).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {logs.length === 0 && (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <Typography sx={{ color: 'rgba(148, 163, 184, 0.5)' }}>
                No logs available yet
              </Typography>
            </Box>
          )}
        </Paper>
      </Container>
    </Box>
  );
};
