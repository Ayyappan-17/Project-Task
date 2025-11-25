import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/apod';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apodService = {
  // Get today's APOD
  getToday: async () => {
    const response = await api.get('/today');
    return response.data;
  },

  // Get APOD for a specific date
  getByDate: async (date) => {
    const response = await api.get(`/date/${date}`);
    return response.data;
  },

  // Get APOD range
  getRange: async (startDate, endDate) => {
    const response = await api.get('/range', {
      params: {
        start_date: startDate,
        end_date: endDate,
      },
    });
    return response.data;
  },
};

export default apodService;