import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Box,
  Chip,
  Grid,
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { Website } from '../types';

interface WebsiteCardProps {
  website: Website;
  onEdit: (website: Website) => void;
  onDelete: (id: number) => void;
}

export const WebsiteCard: React.FC<WebsiteCardProps> = ({
  website,
  onEdit,
  onDelete,
}) => {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box flex={1}>
            <Typography variant="h6" gutterBottom>
              {website.name}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ wordBreak: 'break-all', mb: 1 }}
            >
              {website.url}
            </Typography>
            <Box display="flex" gap={1} flexWrap="wrap" mt={1}>
              <Chip label={website.method} size="small" color="primary" />
              <Chip
                label={`Status: ${website.expected_status}`}
                size="small"
                color="secondary"
              />
              <Chip
                label={website.enabled ? 'Enabled' : 'Disabled'}
                size="small"
                color={website.enabled ? 'success' : 'default'}
              />
            </Box>
          </Box>
          <Box display="flex" gap={1}>
            <IconButton
              size="small"
              color="primary"
              onClick={() => onEdit(website)}
              aria-label="edit"
            >
              <EditIcon />
            </IconButton>
            <IconButton
              size="small"
              color="error"
              onClick={() => onDelete(website.id)}
              aria-label="delete"
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

interface WebsiteListProps {
  websites: Website[];
  onEdit: (website: Website) => void;
  onDelete: (id: number) => void;
}

export const WebsiteList: React.FC<WebsiteListProps> = ({
  websites,
  onEdit,
  onDelete,
}) => {
  if (websites.length === 0) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="200px"
      >
        <Typography variant="h6" color="text.secondary">
          No websites configured. Add your first website to start monitoring!
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={2}>
      {websites.map((website) => (
        <Grid item xs={12} sm={6} md={4} key={website.id}>
          <WebsiteCard
            website={website}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </Grid>
      ))}
    </Grid>
  );
};
