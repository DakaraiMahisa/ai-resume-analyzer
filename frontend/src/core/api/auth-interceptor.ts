import type {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from "axios";

import { useAuthStore } from "@/core/auth/auth-store";
import { tokenStorage } from "@/core/auth/token-storage";

type TokenPair = {
  accessToken: string;
  refreshToken: string;
};

type RefreshAccessToken = (refreshToken: string) => Promise<TokenPair>;

type RetryableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

export const configureAuthInterceptor = (
  client: AxiosInstance,
  refreshAccessToken: RefreshAccessToken,
): void => {
  let refreshPromise: Promise<TokenPair> | null = null;

  client.interceptors.request.use((config) => {
    const accessToken = tokenStorage.getAccessToken();

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as
        | RetryableRequestConfig
        | undefined;

      if (
        error.response?.status !== 401 ||
        !originalRequest ||
        originalRequest._retry
      ) {
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      const currentAccessToken = tokenStorage.getAccessToken();

      // Another request may already have refreshed the token.
      if (
        currentAccessToken &&
        originalRequest.headers.Authorization !== `Bearer ${currentAccessToken}`
      ) {
        originalRequest.headers.Authorization = `Bearer ${currentAccessToken}`;

        return client(originalRequest);
      }

      const refreshToken = tokenStorage.getRefreshToken();

      if (!refreshToken) {
        useAuthStore.getState().clearAuthentication();
        return Promise.reject(error);
      }

      try {
        if (!refreshPromise) {
          refreshPromise = refreshAccessToken(refreshToken)
            .then((response) => {
              useAuthStore
                .getState()
                .setAuthenticated(response.accessToken, response.refreshToken);

              return response;
            })
            .finally(() => {
              refreshPromise = null;
            });
        }

        const response = await refreshPromise;

        originalRequest.headers.Authorization = `Bearer ${response.accessToken}`;

        return client(originalRequest);
      } catch (refreshError) {
        useAuthStore.getState().clearAuthentication();

        return Promise.reject(refreshError);
      }
    },
  );
};
