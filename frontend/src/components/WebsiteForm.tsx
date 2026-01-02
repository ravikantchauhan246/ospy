import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Box,
} from '@mui/material';
import { Website, WebsiteFormData } from '../types';

interface WebsiteFormProps {
  open: boolean;
  website: Website | null;
  onClose: () => void;
  onSubmit: (data: WebsiteFormData) => void;
}

const HTTP_METHODS = ['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'PATCH'];

export const WebsiteForm: React.FC<WebsiteFormProps> = ({
  open,
  website,
  onClose,
  onSubmit,
}) => {
  const [formData, setFormData] = useState<WebsiteFormData>({
    name: '',
    url: '',
    method: 'GET',
    expected_status: 200,
  });

  useEffect(() => {
    if (website) {
      setFormData({
        name: website.name,
        url: website.url,
        method: website.method,
        expected_status: website.expected_status,
        headers: website.headers,
      });
    } else {
      setFormData({
        name: '',
        url: '',
        method: 'GET',
        expected_status: 200,
      });
    }
  }, [website, open]);

  const handleChange = (field: keyof WebsiteFormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>
          {website ? 'Edit Website' : 'Add New Website'}
        </DialogTitle>
        <DialogContent>
          <Box display="flex" flexDirection="column" gap={2} mt={1}>
            <TextField
              label="Website Name"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              required
              fullWidth
              placeholder="e.g., My Website"
            />
            <TextField
              label="URL"
              value={formData.url}
              onChange={(e) => handleChange('url', e.target.value)}
              required
              fullWidth
              type="url"
              placeholder="https://example.com"
            />
            <TextField
              select
              label="HTTP Method"
              value={formData.method}
              onChange={(e) => handleChange('method', e.target.value)}
              required
              fullWidth
            >
              {HTTP_METHODS.map((method) => (
                <MenuItem key={method} value={method}>
                  {method}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Expected Status Code"
              value={formData.expected_status}
              onChange={(e) =>
                handleChange('expected_status', parseInt(e.target.value) || 200)
              }
              required
              fullWidth
              type="number"
              inputProps={{ min: 100, max: 599 }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" color="primary">
            {website ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
