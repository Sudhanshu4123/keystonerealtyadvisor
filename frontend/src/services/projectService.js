import api from './api';
import { FEATURED_PROJECTS } from '../data/fallbackProjects';
import { DEVELOPERS_DATA } from '../data/developersData';

function normalizeDeveloperProject(match, dev) {
  const normalizedConfigs = (match.configurations || []).map((cfg, idx) =>
    typeof cfg === 'string'
      ? {
          id: `${match.id}-cfg-${idx}`,
          name: cfg,
          availabilityStatus: match.statusLabel || 'Available',
        }
      : { id: cfg.id || `${match.id}-cfg-${idx}`, ...cfg }
  );

  const normalizedHighlights = (match.highlights || []).map((hl, idx) =>
    typeof hl === 'string'
      ? {
          id: `${match.id}-hl-${idx}`,
          title: hl,
          description: '',
        }
      : { id: hl.id || `${match.id}-hl-${idx}`, ...hl }
  );

  return {
    ...match,
    configurations: normalizedConfigs,
    highlights: normalizedHighlights,
    builderName: dev.name,
    developer: {
      name: dev.name,
      established: dev.established,
      deliveredUnits: dev.stats?.deliveredHomes,
      description: dev.about?.[0] || dev.tagline,
    },
  };
}

function findDeveloperProject(identifier) {
  if (!identifier) return null;
  const clean = String(identifier).trim().toLowerCase();
  for (const dev of DEVELOPERS_DATA) {
    if (dev.projects) {
      const match = dev.projects.find(
        (p) => (p.slug && p.slug.toLowerCase() === clean) || String(p.id).toLowerCase() === clean
      );
      if (match) {
        return normalizeDeveloperProject(match, dev);
      }
    }
  }
  return null;
}

function findFallbackProject(identifier) {
  if (!identifier) return null;
  const clean = String(identifier).trim().toLowerCase();
  const direct = FEATURED_PROJECTS.find(
    (p) => (p.slug && p.slug.toLowerCase() === clean) || String(p.id).toLowerCase() === clean
  );
  if (direct) return direct;
  return findDeveloperProject(identifier);
}

function safeParseJsonField(raw) {
  if (!raw || typeof raw !== 'string') return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function mergeProjectWithFallback(apiRes, identifier) {
  const isWrapped = apiRes && apiRes.data && !apiRes.name;
  const rawPayload = isWrapped ? apiRes.data : apiRes;
  if (!rawPayload || typeof rawPayload !== 'object') {
    return findFallbackProject(identifier) || apiRes;
  }

  const parsedWhy = Array.isArray(rawPayload.whyConsider) ? rawPayload.whyConsider : safeParseJsonField(rawPayload.whyConsiderJson);
  const parsedPhases = Array.isArray(rawPayload.phases) ? rawPayload.phases : safeParseJsonField(rawPayload.phasesJson);
  const parsedPriceInsights = rawPayload.priceInsights || safeParseJsonField(rawPayload.priceInsightsJson);
  const parsedConnectivity = rawPayload.connectivity || safeParseJsonField(rawPayload.connectivityJson);

  const payload = {
    ...rawPayload,
    ...(parsedWhy ? { whyConsider: parsedWhy } : {}),
    ...(parsedPhases ? { phases: parsedPhases } : {}),
    ...(parsedPriceInsights ? { priceInsights: parsedPriceInsights } : {}),
    ...(parsedConnectivity ? { connectivity: parsedConnectivity } : {}),
  };

  const fallback = findFallbackProject(identifier);
  if (!fallback) {
    return isWrapped ? { ...apiRes, data: payload } : payload;
  }

  const hasCustomImages = Array.isArray(payload.images) && payload.images.length > 0;
  const isOldPlaceholderCover =
    !payload.coverImageUrl || String(payload.coverImageUrl).includes('images.unsplash.com/photo-1545324418-cc1a3fa10c00');

  const merged = {
    ...fallback,
    ...payload,
    coverImageUrl: isOldPlaceholderCover && fallback.coverImageUrl ? fallback.coverImageUrl : payload.coverImageUrl,
    images: hasCustomImages ? payload.images : fallback.images,
    galleryImages: Array.isArray(payload.galleryImages) && payload.galleryImages.length > 0 ? payload.galleryImages : fallback.galleryImages,
    brochureUrl: payload.brochureUrl || fallback.brochureUrl,
    phases: Array.isArray(payload.phases) && payload.phases.length > 0 ? payload.phases : fallback.phases,
    priceInsights: payload.priceInsights || fallback.priceInsights,
    featureRatings: payload.featureRatings || fallback.featureRatings,
    whyConsider: Array.isArray(payload.whyConsider) && payload.whyConsider.length > 0 ? payload.whyConsider : fallback.whyConsider,
    connectivity: payload.connectivity || fallback.connectivity,
  };

  return isWrapped ? { ...apiRes, data: merged } : merged;
}

export const projectService = {
  // Public & Discovery Methods
  async searchProjects(params = {}) {
    const queryParams = new URLSearchParams();
    Object.keys(params).forEach((key) => {
      if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
        queryParams.append(key, params[key]);
      }
    });
    try {
      const res = await api.get(`/api/projects?${queryParams.toString()}`);
      const pageData = res?.data || res;
      if (pageData && Array.isArray(pageData.content)) {
        if (pageData.content.length > 0 || params.query || params.city || params.locality || params.projectType) {
          return res;
        }
      }
      return {
        content: FEATURED_PROJECTS,
        totalElements: FEATURED_PROJECTS.length,
        totalPages: 1,
        number: 0,
        size: 9
      };
    } catch {
      let filtered = [...FEATURED_PROJECTS];
      if (params.query) {
        const q = params.query.toLowerCase();
        filtered = filtered.filter(p =>
          p.name?.toLowerCase().includes(q) ||
          p.builderName?.toLowerCase().includes(q) ||
          p.locality?.toLowerCase().includes(q) ||
          p.city?.toLowerCase().includes(q) ||
          p.reraNumber?.toLowerCase().includes(q)
        );
      }
      if (params.city) {
        filtered = filtered.filter(p => p.city?.toLowerCase() === params.city.toLowerCase());
      }
      if (params.projectType) {
        filtered = filtered.filter(p => p.projectType === params.projectType);
      }
      if (params.minPrice) {
        const min = Number(params.minPrice);
        if (!isNaN(min)) {
          filtered = filtered.filter(p => !p.maxPrice || p.maxPrice >= min);
        }
      }
      if (params.maxPrice) {
        const max = Number(params.maxPrice);
        if (!isNaN(max)) {
          filtered = filtered.filter(p => !p.minPrice || p.minPrice <= max);
        }
      }
      return {
        content: filtered,
        totalElements: filtered.length,
        totalPages: 1,
        number: 0,
        size: 9
      };
    }
  },

  async getFeaturedProjects() {
    try {
      const res = await api.get('/api/projects/featured');
      const data = res?.data || res;
      if (Array.isArray(data) && data.length > 0) return res;
      return FEATURED_PROJECTS;
    } catch {
      return FEATURED_PROJECTS;
    }
  },

  async getProjectById(id) {
    const devFallback = findDeveloperProject(id);
    if (devFallback && !FEATURED_PROJECTS.some((p) => String(p.id).toLowerCase() === String(id).trim().toLowerCase())) {
      return devFallback;
    }
    try {
      const res = await api.get(`/api/projects/${id}`);
      if (res?.data || res?.name) return mergeProjectWithFallback(res, id);
      const fallback = findFallbackProject(id);
      if (fallback) return fallback;
      return res;
    } catch (err) {
      const fallback = findFallbackProject(id);
      if (fallback) return fallback;
      throw err;
    }
  },

  async getProjectBySlug(slug) {
    const devFallback = findDeveloperProject(slug);
    if (devFallback && !FEATURED_PROJECTS.some((p) => p.slug && p.slug.toLowerCase() === String(slug).trim().toLowerCase())) {
      return devFallback;
    }
    try {
      const res = await api.get(`/api/projects/slug/${slug}`);
      if (res?.data || res?.name) return mergeProjectWithFallback(res, slug);
      const fallback = findFallbackProject(slug);
      if (fallback) return fallback;
      return res;
    } catch (err) {
      const fallback = findFallbackProject(slug);
      if (fallback) return fallback;
      throw err;
    }
  },

  // Admin Project Management
  async getAdminProjects(params = {}) {
    const queryParams = new URLSearchParams();
    Object.keys(params).forEach((key) => {
      if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
        queryParams.append(key, params[key]);
      }
    });
    return api.get(`/api/admin/projects?${queryParams.toString()}`);
  },

  async getAdminProjectById(id) {
    return api.get(`/api/admin/projects/${id}`);
  },

  async createProject(data) {
    return api.post('/api/admin/projects', data);
  },

  async updateProject(id, data) {
    return api.put(`/api/admin/projects/${id}`, data);
  },

  async deleteProject(id) {
    return api.delete(`/api/admin/projects/${id}`);
  },

  async updateProjectStatus(id, status) {
    return api.patch(`/api/admin/projects/${id}/status`, { status });
  },

  // Images & Media Management
  async uploadProjectImages(id, files, imageType = 'GALLERY', setFirstAsCover = false) {
    const formData = new FormData();
    if (files instanceof FormData) {
      return api.post(`/api/admin/projects/${id}/images`, files, {
        params: { imageType, setFirstAsCover },
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    }
    if (Array.isArray(files)) {
      files.forEach((file) => formData.append('files', file));
    } else {
      formData.append('files', files);
    }
    return api.post(`/api/admin/projects/${id}/images`, formData, {
      params: { imageType, setFirstAsCover },
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  async deleteProjectImage(imageId) {
    return api.delete(`/api/admin/projects/images/${imageId}`);
  },

  async setProjectCoverImage(projectId, imageId) {
    return api.patch(`/api/admin/projects/${projectId}/cover/${imageId}`);
  },

  // Documents Management
  async uploadProjectDocument(id, fileOrFormData, documentName, documentType, isPublic) {
    let payload = fileOrFormData;
    if (!(fileOrFormData instanceof FormData)) {
      payload = new FormData();
      payload.append('file', fileOrFormData);
      if (documentName) payload.append('documentName', documentName);
      if (documentType) payload.append('documentType', documentType);
      payload.append('isPublic', isPublic !== undefined ? isPublic : true);
    }
    return api.post(`/api/admin/projects/${id}/documents`, payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  async deleteProjectDocument(documentId) {
    return api.delete(`/api/admin/projects/documents/${documentId}`);
  },

  // Unit Configurations
  async addConfiguration(projectId, data) {
    return api.post(`/api/admin/projects/${projectId}/configurations`, data);
  },

  async updateConfiguration(configId, data) {
    return api.put(`/api/admin/projects/configurations/${configId}`, data);
  },

  async deleteConfiguration(configId) {
    return api.delete(`/api/admin/projects/configurations/${configId}`);
  },

  // Amenities
  async addAmenity(projectId, data) {
    return api.post(`/api/admin/projects/${projectId}/amenities`, data);
  },

  async deleteAmenity(amenityId) {
    return api.delete(`/api/admin/projects/amenities/${amenityId}`);
  },

  // Specifications
  async addSpecification(projectId, data) {
    return api.post(`/api/admin/projects/${projectId}/specifications`, data);
  },

  async deleteSpecification(specId) {
    return api.delete(`/api/admin/projects/specifications/${specId}`);
  },

  // Highlights
  async addHighlight(projectId, data) {
    return api.post(`/api/admin/projects/${projectId}/highlights`, data);
  },

  async deleteHighlight(highlightId) {
    return api.delete(`/api/admin/projects/highlights/${highlightId}`);
  },

  // Floor Plans
  async addFloorPlan(projectId, dataOrFormData) {
    return api.post(`/api/admin/projects/${projectId}/floor-plans`, dataOrFormData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  async deleteFloorPlan(floorPlanId) {
    return api.delete(`/api/admin/projects/floor-plans/${floorPlanId}`);
  },

  // Videos
  async addVideo(projectId, data) {
    return api.post(`/api/admin/projects/${projectId}/videos`, data);
  },

  async deleteVideo(videoId) {
    return api.delete(`/api/admin/projects/videos/${videoId}`);
  },
};

export default projectService;

