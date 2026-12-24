import api from './api';

export const authService = {
  async register(data) {
    return api.post('/api/auth/register', data);
  },

  async login(data) {
    return api.post('/api/auth/login', data);
  },

  async googleLogin(token) {
    return api.post('/api/auth/google', { token });
  },

  async getProfile() {
    return api.get('/api/users/profile');
  },

  async updateProfile(data) {
    return api.put('/api/users/profile', data);
  },

  async changePassword(data) {
    return api.put('/api/users/password', data);
  },

  async forgotPassword(email) {
    return api.post('/api/auth/forgot-password', { email });
  },

  async logout() {
    return api.post('/api/auth/logout');
  },

  async resetPassword(token, newPassword) {
    return api.post('/api/auth/reset-password', { token, newPassword });
  }
};

export default authService;
