import axios from 'axios';
import { store } from '../store/store';
import { setTokens, clearTokens } from '../store/slices/authSlice';
import { getAccessToken, getRefreshToken, setAccessToken, setRefreshToken } from '../utils/tokenManager';

const API_URL = 'https://your-api-url.com/api'; // Replace with your API URL

const authService = {
  login: async (credentials) => {
    const response = await axios.post(`${API_URL}/login`, credentials);
    const { accessToken, refreshToken } = response.data;
    setAccessToken(accessToken);
    setRefreshToken(refreshToken);
    store.dispatch(setTokens({ accessToken, refreshToken }));
    return response.data;
  },

  logout: () => {
    clearTokens();
    store.dispatch(clearTokens());
  },

  refreshAccessToken: async () => {
    const refreshToken = getRefreshToken();
    const response = await axios.post(`${API_URL}/refresh`, { refreshToken });
    const { accessToken } = response.data;
    setAccessToken(accessToken);
    store.dispatch(setTokens({ accessToken }));
    return accessToken;
  },
};

export default authService;