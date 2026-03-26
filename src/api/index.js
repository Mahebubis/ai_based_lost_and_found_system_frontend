// import axios from 'axios';

// const BASE = 'http://localhost/lost-found/backend/api';

// // const api = axios.create({ baseURL: BASE, withCredentials: true });
// const api = axios.create({ baseURL: BASE });

// api.interceptors.request.use(cfg => {
//   const token = localStorage.getItem('lf_token');
//   if (token) cfg.headers.Authorization = `Bearer ${token}`;
//   return cfg;
// });

// api.interceptors.response.use(
//   r => r,
//   err => {
//     if (err.response?.status === 401) {
//       localStorage.removeItem('lf_token');
//       localStorage.removeItem('lf_user');
//       window.location.href = '/login';
//     }
//     return Promise.reject(err);
//   }
// );

// // Auth
// export const register = d => api.post('/auth/register.php', d);
// export const login = d => api.post('/auth/login.php', d);
// export const logout = () => api.post('/auth/logout.php');
// export const verifyToken = () => api.get('/auth/verify.php');

// // Lost items
// export const reportLostItem = fd => api.post('/lost/report.php', fd);
// export const getLostItems = p => api.get('/lost/list.php', { params: p });
// export const updateLostItem = d => api.post('/lost/update.php', d);

// // Found items
// export const reportFoundItem = fd => api.post('/found/report.php', fd);
// export const getFoundItems = p => api.get('/found/list.php', { params: p });
// export const updateFoundItem = d => api.post('/found/update.php', d);

// // Admin
// export const getAdminDashboard = () => api.get('/admin/dashboard.php');
// export const getAdminLogs = p => api.get('/admin/logs.php', { params: p });
// export const getAdminUsers = p => api.get('/admin/users.php', { params: p });
// export const updateAdminUser = d => api.put('/admin/users.php', d);

// // User profile
// export const getProfile = () => api.get('/user/profile.php');
// export const updateProfile = d => api.put('/user/profile.php', d);

// export default api;

// // Delete
// export const deleteLostItem = d => api.post('/lost/delete.php', d);
// export const deleteFoundItem = d => api.post('/found/delete.php', d);

// // User stats
// export const getUserStats = () => api.get('/user/stats.php');



import axios from 'axios';

const BASE = '/api';

// const api = axios.create({ baseURL: BASE, withCredentials: true });
const api = axios.create({ baseURL: BASE });

api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('lf_token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

api.interceptors.response.use(
  r => r,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('lf_token');
      localStorage.removeItem('lf_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const register = d => api.post('/auth/register.php', d);
export const login = d => api.post('/auth/login.php', d);
export const logout = () => api.post('/auth/logout.php');
export const verifyToken = () => api.get('/auth/verify.php');

// Lost items
export const reportLostItem = fd => api.post('/lost/report.php', fd);
export const getLostItems = p => api.get('/lost/list.php', { params: p });
export const updateLostItem = d => api.post('/lost/update.php', d);

// Found items
export const reportFoundItem = fd => api.post('/found/report.php', fd);
export const getFoundItems = p => api.get('/found/list.php', { params: p });
export const updateFoundItem = d => api.post('/found/update.php', d);

// Admin
export const getAdminDashboard = () => api.get('/admin/dashboard.php');
export const getAdminLogs = p => api.get('/admin/logs.php', { params: p });
export const getAdminUsers = p => api.get('/admin/users.php', { params: p });
export const updateAdminUser = d => api.put('/admin/users.php', d);

// User profile
export const getProfile = () => api.get('/user/profile.php');
export const updateProfile = d => api.put('/user/profile.php', d);

export default api;

// Delete
export const deleteLostItem = d => api.post('/lost/delete.php', d);
export const deleteFoundItem = d => api.post('/found/delete.php', d);

// User stats
export const getUserStats = () => api.get('/user/stats.php');