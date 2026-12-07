import api from './api';
import { DEVELOPERS_DATA, getDeveloperBySlug as getLocalDeveloper, getAllDevelopers as getLocalAll } from '../data/developersData';

export const developerService = {
  async getAllDevelopers() {
    try {
      const res = await api.get('/api/developers');
      const data = res?.data || res;
      if (Array.isArray(data) && data.length > 0) return data;
      return getLocalAll();
    } catch {
      return getLocalAll();
    }
  },

  async getDeveloperBySlug(slug) {
    try {
      const res = await api.get(`/api/developers/${slug}`);
      const data = res?.data || res;
      if (data && (data.name || data.id)) return data;
      const local = getLocalDeveloper(slug);
      if (local) return local;
      return data;
    } catch {
      const local = getLocalDeveloper(slug);
      if (local) return local;
      throw new Error(`Developer profile '${slug}' not found.`);
    }
  },

  async getDeveloperProjects(slug) {
    const dev = getLocalDeveloper(slug);
    return dev ? dev.projects || [] : [];
  }
};

export default developerService;
