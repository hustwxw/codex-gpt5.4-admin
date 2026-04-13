import type { RequestConfig } from '@umijs/max';
import { history } from '@umijs/max';
import { clearCurrentUser, clearToken, getCurrentUser, getToken } from '@/services/auth';

export async function getInitialState() {
  const token = getToken();
  const currentUser = token ? getCurrentUser() : undefined;

  return {
    currentUser,
    settings: {
      appName: 'Frame Admin',
    },
  };
}

export const request: RequestConfig = {
  timeout: 10000,
  errorConfig: {
    errorHandler(error) {
      const status = (error as { response?: { status?: number } }).response?.status;

      if (status === 401) {
        clearToken();
        clearCurrentUser();
        history.push('/login');
      }

      throw error;
    },
  },
  requestInterceptors: [
    (url, options) => {
      const token = getToken();

      return {
        url,
        options: {
          ...options,
          headers: {
            ...options.headers,
            Authorization: token ? `Bearer ${token}` : '',
          },
        },
      };
    },
  ],
};