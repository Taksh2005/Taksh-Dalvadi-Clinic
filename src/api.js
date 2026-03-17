import axios from 'axios';

const api = axios.create({
  baseURL: 'https://cmsback.sampaarsh.cloud', // Set your base URL here
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

export default api