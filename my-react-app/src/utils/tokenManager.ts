import { getItem, setItem, removeItem } from './storageManager';

const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';

export const storeAccessToken = (token: string) => {
    setItem(ACCESS_TOKEN_KEY, token);
};

export const getAccessToken = () => {
    return getItem(ACCESS_TOKEN_KEY);
};

export const removeAccessToken = () => {
    removeItem(ACCESS_TOKEN_KEY);
};

export const storeRefreshToken = (token: string) => {
    setItem(REFRESH_TOKEN_KEY, token);
};

export const getRefreshToken = () => {
    return getItem(REFRESH_TOKEN_KEY);
};

export const removeRefreshToken = () => {
    removeItem(REFRESH_TOKEN_KEY);
};