import axios from 'axios';

const PROD_BACKEND = 'https://manish-portfolio-gx2o.onrender.com';

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD ? `${PROD_BACKEND}/api` : '/api'),
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const resolveAssetUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:') || url.startsWith('blob:')) {
    return url;
  }
  if (url.startsWith('/uploads/')) {
    const base = (import.meta.env.VITE_API_URL || '').replace(/\/api\/?$/, '') || (import.meta.env.PROD ? PROD_BACKEND : '');
    return `${base}${url}`;
  }
  return url;
};

// Lightweight in-memory GET cache & in-flight deduplication for fast navigation
const CACHE_TTL_MS = 60 * 1000;
const getCache = new Map();
const inFlightGets = new Map();

const cachedGet = (url, config = {}) => {
  const key = `${url}:${JSON.stringify(config?.params || {})}`;
  const now = Date.now();
  const cached = getCache.get(key);
  if (cached && now - cached.ts < CACHE_TTL_MS) {
    return Promise.resolve(cached.res);
  }
  if (inFlightGets.has(key)) {
    return inFlightGets.get(key);
  }
  const req = api
    .get(url, config)
    .then((res) => {
      getCache.set(key, { res, ts: Date.now() });
      inFlightGets.delete(key);
      return res;
    })
    .catch((err) => {
      inFlightGets.delete(key);
      throw err;
    });
  inFlightGets.set(key, req);
  return req;
};

export const clearApiCache = () => {
  getCache.clear();
};

// Clear read cache whenever any mutation succeeds
api.interceptors.response.use(
  (response) => {
    const method = response.config?.method?.toLowerCase();
    if (method && method !== 'get') {
      getCache.clear();
    }
    return response;
  },
  (error) => {
    // If 401 Unauthorized occurs on protected routes (except during login check), handle gracefully
    if (error.response && error.response.status === 401) {
      const currentPath = window.location.pathname;
      if (currentPath.startsWith('/admin') && currentPath !== '/admin/login') {
        // Redirect to login if on protected admin page
        window.location.href = '/admin/login?sessionExpired=true';
      }
    }
    return Promise.reject(error);
  }
);

// ============================================================================
// API Service Methods
// ============================================================================

// Authentication
export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me'),
  updatePassword: (passwords) => api.put('/auth/password', passwords),
};

// Profile
export const profileService = {
  getProfile: () => cachedGet('/profile'),
  updateProfile: (formData) =>
    api.put('/profile', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }),
};

// Projects
export const projectService = {
  getProjects: (params) => cachedGet('/projects', { params }),
  getProjectById: (id) => cachedGet(`/projects/${id}`),
  createProject: (formData) =>
    api.post('/projects', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }),
  updateProject: (id, formData) =>
    api.put(`/projects/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }),
  deleteProject: (id) => api.delete(`/projects/${id}`),
};

// Skills
export const skillService = {
  getSkills: () => cachedGet('/skills'),
  createSkill: (data) => api.post('/skills', data),
  updateSkill: (id, data) => api.put(`/skills/${id}`, data),
  deleteSkill: (id) => api.delete(`/skills/${id}`),
};

// Experience & Education
export const experienceService = {
  getExperience: (params) => cachedGet('/experience', { params }),
  createExperience: (data) => api.post('/experience', data),
  updateExperience: (id, data) => api.put(`/experience/${id}`, data),
  deleteExperience: (id) => api.delete(`/experience/${id}`),
};

// Contact Messages
export const messageService = {
  createMessage: (data) => api.post('/messages', data),
  getMessages: (params) => api.get('/messages', { params }),
  getMessageById: (id) => api.get(`/messages/${id}`),
  updateMessageStatus: (id, data) => api.patch(`/messages/${id}`, data),
  deleteMessage: (id) => api.delete(`/messages/${id}`),
};

// Dashboard Stats
export const dashboardService = {
  getStats: () => api.get('/dashboard/stats'),
};

// Website Settings
export const settingsService = {
  getSettings: () => cachedGet('/settings'),
  updateSettings: (data) => api.put('/settings', data),
};

export default api;
