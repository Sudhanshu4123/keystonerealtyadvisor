import api from './api';

export const developerService = {
  async getAllDevelopers() {
    const res = await api.get('/api/developers');
    const data = res?.data || res;
    return Array.isArray(data) ? data : [];
  },

  async getDeveloperBySlug(slug) {
    const res = await api.get(`/api/developers/${slug}`);
    return res?.data || res;
  },

  async getDeveloperProjects(slug) {
    const dev = await this.getDeveloperBySlug(slug);
    return dev?.projects || [];
  },

  // Admin Developer Management APIs
  async getAdminDevelopers() {
    const res = await api.get('/api/admin/developers');
    return res?.data || res || [];
  },

  async getAdminDeveloperById(id) {
    const res = await api.get(`/api/admin/developers/${id}`);
    return res?.data || res;
  },

  async createDeveloper(payload) {
    const res = await api.post('/api/admin/developers', payload);
    return res?.data || res;
  },

  async updateDeveloper(id, payload) {
    const res = await api.put(`/api/admin/developers/${id}`, payload);
    return res?.data || res;
  },

  async uploadDeveloperLogo(id, file) {
    const formData = new FormData();
    formData.append('file', file);
    const res = await api.post(`/api/admin/developers/${id}/logo`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res?.data || res;
  },

  async deleteDeveloper(id) {
    return api.delete(`/api/admin/developers/${id}`);
  },
};

export default developerService;
