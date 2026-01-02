import React from 'react';
import {
  Card,
  CardContent,
  CardActionArea,
  Typography,
  IconButton,
  Box,
  Chip,
  LinearProgress,
  Tooltip,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Speed as SpeedIcon,
  Timeline as TimelineIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { Website, WebsiteStats } from '../types';

interface WebsiteCardProps {
  website: Website;
  stats?: WebsiteStats;
  onEdit: (website: Website) => void;
  onDelete: (id: number) => void;
}

export const WebsiteCard: React.FC<WebsiteCardProps> = ({
  website,
  stats,
  onEdit,
  onDelete,
}) => {
  const navigate = useNavigate();
  const isUp = stats?.last_status === 'UP';
  const uptimePercent = stats?.uptime_percent || 0;
  const avgResponseTime = stats?.avg_response_time || 0;
  const totalChecks = stats?.total_checks || 0;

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

  const handleCardClick = () => {
    navigate(`/dashboard/${encodeURIComponent(website.name)}`);
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(website);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(website.id);
  };

  return (
    <Card
      sx={{
        height: '100%',
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        border: '1px solid',
        borderColor: isUp ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)',
        borderRadius: 3,
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: isUp
            ? '0 12px 40px rgba(16, 185, 129, 0.2)'
            : '0 12px 40px rgba(239, 68, 68, 0.2)',
          borderColor: isUp ? 'rgba(16, 185, 129, 0.5)' : 'rgba(239, 68, 68, 0.5)',
        },
      }}
    >
      <CardActionArea onClick={handleCardClick} sx={{ height: '100%' }}>
        <CardContent sx={{ p: 3, height: '100%' }}>
          {/* Header */}
          <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
            <Box display="flex" alignItems="center" gap={1.5}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  background: isUp
                    ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                    : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: isUp
                    ? '0 4px 14px rgba(16, 185, 129, 0.4)'
                    : '0 4px 14px rgba(239, 68, 68, 0.4)',
                }}
              >
                {isUp ? (
                  <CheckCircleIcon sx={{ color: 'white', fontSize: 28 }} />
                ) : (
                  <ErrorIcon sx={{ color: 'white', fontSize: 28 }} />
                )}
              </Box>
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '1.1rem',
                    lineHeight: 1.2,
                  }}
                >
                  {website.name}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'rgba(148, 163, 184, 0.8)',
                    fontSize: '0.75rem',
                    maxWidth: 180,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {website.url}
                </Typography>
              </Box>
            </Box>
            <Box display="flex" gap={0.5}>
              <Tooltip title="Edit">
                <IconButton
                  size="small"
                  onClick={handleEditClick}
                  sx={{
                    color: 'rgba(148, 163, 184, 0.6)',
                    '&:hover': { color: '#3b82f6', bgcolor: 'rgba(59, 130, 246, 0.1)' },
                  }}
                >
                  <EditIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete">
                <IconButton
                  size="small"
                  onClick={handleDeleteClick}
                  sx={{
                    color: 'rgba(148, 163, 184, 0.6)',
                    '&:hover': { color: '#ef4444', bgcolor: 'rgba(239, 68, 68, 0.1)' },
                  }}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>

          {/* Status Chip */}
          <Box mb={2.5}>
            <Chip
              label={isUp ? 'Operational' : 'Down'}
              size="small"
              sx={{
                bgcolor: isUp ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                color: isUp ? '#10b981' : '#ef4444',
                fontWeight: 600,
                fontSize: '0.7rem',
                height: 24,
              }}
            />
            <Chip
              label={website.method}
              size="small"
              sx={{
                ml: 1,
                bgcolor: 'rgba(59, 130, 246, 0.15)',
                color: '#3b82f6',
                fontWeight: 500,
                fontSize: '0.7rem',
                height: 24,
              }}
            />
          </Box>

          {/* Metrics Grid */}
          <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2} mb={2}>
            {/* Uptime */}
            <Box
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: 'rgba(15, 23, 42, 0.6)',
                border: '1px solid rgba(51, 65, 85, 0.5)',
              }}
            >
              <Box display="flex" alignItems="center" gap={0.5} mb={0.5}>
                <TrendingUpIcon sx={{ fontSize: 14, color: getUptimeColor(uptimePercent) }} />
                <Typography sx={{ fontSize: '0.65rem', color: 'rgba(148, 163, 184, 0.7)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  Uptime
                </Typography>
              </Box>
              <Typography sx={{ fontSize: '1.25rem', fontWeight: 700, color: getUptimeColor(uptimePercent) }}>
                {uptimePercent.toFixed(1)}%
              </Typography>
            </Box>

            {/* Response Time */}
            <Box
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: 'rgba(15, 23, 42, 0.6)',
                border: '1px solid rgba(51, 65, 85, 0.5)',
              }}
            >
              <Box display="flex" alignItems="center" gap={0.5} mb={0.5}>
                <SpeedIcon sx={{ fontSize: 14, color: getResponseTimeColor(avgResponseTime) }} />
                <Typography sx={{ fontSize: '0.65rem', color: 'rgba(148, 163, 184, 0.7)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  Avg Response
                </Typography>
              </Box>
              <Typography sx={{ fontSize: '1.25rem', fontWeight: 700, color: getResponseTimeColor(avgResponseTime) }}>
                {avgResponseTime < 1000 ? `${Math.round(avgResponseTime)}ms` : `${(avgResponseTime / 1000).toFixed(1)}s`}
              </Typography>
            </Box>
          </Box>

          {/* Uptime Progress Bar */}
          <Box mb={2}>
            <Box display="flex" justifyContent="space-between" mb={0.5}>
              <Typography sx={{ fontSize: '0.7rem', color: 'rgba(148, 163, 184, 0.7)' }}>
                Uptime (24h)
              </Typography>
              <Typography sx={{ fontSize: '0.7rem', color: 'rgba(148, 163, 184, 0.9)' }}>
                {totalChecks} checks
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={uptimePercent}
              sx={{
                height: 6,
                borderRadius: 3,
                bgcolor: 'rgba(51, 65, 85, 0.5)',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 3,
                  background: `linear-gradient(90deg, ${getUptimeColor(uptimePercent)} 0%, ${getUptimeColor(uptimePercent)}99 100%)`,
                },
              }}
            />
          </Box>

          {/* Footer */}
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box display="flex" alignItems="center" gap={0.5}>
              <TimelineIcon sx={{ fontSize: 14, color: 'rgba(148, 163, 184, 0.5)' }} />
              <Typography sx={{ fontSize: '0.7rem', color: 'rgba(148, 163, 184, 0.6)' }}>
                Click to view dashboard
              </Typography>
            </Box>
            {stats?.last_check && (
              <Typography sx={{ fontSize: '0.65rem', color: 'rgba(148, 163, 184, 0.5)' }}>
                Last: {new Date(stats.last_check).toLocaleTimeString()}
              </Typography>
            )}
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};
