import axios from 'axios';
import { Website, WebsiteFormData, WebsiteStats, MonitorLog } from '../types';

const API_BASE_URL = '/api';

export const websiteApi = {
  // Get all websites
  getWebsites: async (): Promise<Website[]> => {
    const response = await axios.get(`${API_BASE_URL}/config/websites`);
    return response.data;
  },

  // Add a new website
  addWebsite: async (website: WebsiteFormData): Promise<Website> => {
    const response = await axios.post(`${API_BASE_URL}/config/websites`, website);
    return response.data;
  },

  // Update an existing website
  updateWebsite: async (id: number, website: WebsiteFormData): Promise<Website> => {
    const response = await axios.put(`${API_BASE_URL}/config/websites/${id}`, website);
    return response.data;
  },

  // Delete a website
  deleteWebsite: async (id: number): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/config/websites/${id}`);
  },

  // Reload configuration (triggers monitor to pick up changes without restart)
  reloadConfig: async (): Promise<void> => {
    await axios.post(`${API_BASE_URL}/config/reload`);
  },

  // Get statistics for all websites
  getStats: async (duration?: number): Promise<WebsiteStats[]> => {
    const params = duration ? `?duration=${duration}` : '';
    const response = await axios.get(`${API_BASE_URL}/stats${params}`);
    return response.data;
  },

  // Get logs for a specific website
  getLogs: async (websiteName: string, limit?: number): Promise<MonitorLog[]> => {
    const params = new URLSearchParams({ website: websiteName });
    if (limit) params.append('limit', limit.toString());
    const response = await axios.get(`${API_BASE_URL}/logs?${params}`);
    return response.data;
  },
};
