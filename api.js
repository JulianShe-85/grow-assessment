/**
 * 幼芽AI智慧观察系统 - 前端API层
 * 统一管理所有后端API调用
 */
const API_BASE = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:3001/api'
  : '/api';

const Api = {
  async request(url, options = {}) {
    try {
      const resp = await fetch(API_BASE + url, {
        headers: { 'Content-Type': 'application/json' },
        ...options
      });
      const data = await resp.json();
      if (!data.success) throw new Error(data.message || '请求失败');
      return data.data;
    } catch (err) {
      console.error(`API Error [${url}]:`, err);
      throw err;
    }
  },

  // Health
  health: () => Api.request('/health'),

  // Children
  getChildren: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return Api.request('/children' + (q ? '?' + q : ''));
  },
  getChild: (id) => Api.request(`/children/${id}`),
  addChild: (data) => Api.request('/children', { method: 'POST', body: JSON.stringify(data) }),
  updateChild: (id, data) => Api.request(`/children/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  // Observations
  getObservations: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return Api.request('/observations' + (q ? '?' + q : ''));
  },
  addObservation: (data) => Api.request('/observations', { method: 'POST', body: JSON.stringify(data) }),

  // Emotions
  getEmotions: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return Api.request('/emotions' + (q ? '?' + q : ''));
  },

  // Alerts
  getAlerts: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return Api.request('/alerts' + (q ? '?' + q : ''));
  },
  dismissAlert: (id) => Api.request(`/alerts/${id}/dismiss`, { method: 'PUT' }),
  addAlert: (data) => Api.request('/alerts', { method: 'POST', body: JSON.stringify(data) }),

  // Teachers
  getTeachers: () => Api.request('/teachers'),

  // Talents
  getTalents: () => Api.request('/talents'),

  // Artwork
  analyzeArtwork: (data) => Api.request('/artwork/analyze', { method: 'POST', body: JSON.stringify(data) }),

  // Stats
  getStats: () => Api.request('/stats'),

  // Report
  getReport: (childId) => Api.request(`/report/${childId}`),
};
