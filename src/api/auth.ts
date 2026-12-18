/*import { apiClient, apiV1 } from './client';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  access_token: string;
  token_type: string;
  user: {
    id: number;
    name: string;
    email: string;
    role?: string;
  };
}

 
const saveAuthData = (data: AuthResponse) => {
  if (data.success && data.access_token) {
    localStorage.setItem('auth_token', data.access_token);
    localStorage.setItem('token_type', data.token_type);
    localStorage.setItem('user', JSON.stringify(data.user));
  }
};  

const saveAuthData = (data: AuthResponse) => {
  if (data.success && data.access_token) {
    localStorage.setItem('auth_token', data.access_token);
    localStorage.setItem('token_type', data.token_type);
    localStorage.setItem('user', JSON.stringify(data.user));
  }
};

export const authAPI = {
  login: async (credentials: LoginCredentials) => {
    const response = await apiClient.post<AuthResponse>('/login', credentials);
    saveAuthData(response.data);
    return response;
  },

  register: async (data: RegisterData) => {
    const response = await apiClient.post<AuthResponse>('/register', data);
    saveAuthData(response.data);
    return response;
  },
 
  logout: async () => {
    await apiClient.post('/logout');
    ['auth_token', 'token_type', 'user'].forEach(key => localStorage.removeItem(key));
  },
 

logout: async () => {
  try {
    await apiV1.post('/logout'); // → POST /api/v1/logout
  } finally {
    ['auth_token', 'token_type', 'user'].forEach(key => localStorage.removeItem(key));
  }
},

getUser: () => apiV1.get<{ user: AuthResponse['user'] }>('/user'),
updateProfile: (data: Partial<AuthResponse['user']>) =>
  apiV1.put<AuthResponse['user']>('/user', data),

 
  getUser: () => apiClient.get<{ user: AuthResponse['user'] }>('/user'),

  updateProfile: (data: Partial<AuthResponse['user']>) => 
    apiClient.put<AuthResponse['user']>('/user', data), 
};

*/

import { apiClient, apiV1 } from './client';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  access_token: string;
  token_type: string;
  user: {
    id: number;
    name: string;
    email: string;
    role?: string;
  };
}

const saveAuthData = (data: AuthResponse) => {
  if (data.success && data.access_token) {
    localStorage.setItem('auth_token', data.access_token);
    if (data.token_type) localStorage.setItem('token_type', data.token_type);
    if (data.user) localStorage.setItem('user', JSON.stringify(data.user));
  }
};

export const authAPI = {
  // публичные маршруты — /api/login, /api/register
  login: async (credentials: LoginCredentials) => {
    const response = await apiClient.post<AuthResponse>('/login', credentials);
    saveAuthData(response.data);
    return response;
  },

  register: async (data: RegisterData) => {
    const response = await apiClient.post<AuthResponse>('/register', data);
    saveAuthData(response.data);
    return response;
  },

  // защищённые маршруты — под /api/v1
  logout: async () => {
    try {
      await apiV1.post('/logout'); // POST /api/v1/logout
    } finally {
      ['auth_token', 'token_type', 'user'].forEach(key => localStorage.removeItem(key));
    }
  },

  getUser: () => apiV1.get<{ user: AuthResponse['user'] }>('/user'),

  updateProfile: (data: Partial<AuthResponse['user']>) =>
    apiV1.put<AuthResponse['user']>('/user', data),
};