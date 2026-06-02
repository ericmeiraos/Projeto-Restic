import axios from 'axios';
import API_CONFIG from '../config/api.config';

const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token 
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Temporariamente desabilitar redirecionamento automático para debug
    console.error('Erro na requisição:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: error.config?.url,
      method: error.config?.method
    });

    // Redirecionar para login em 401
    if (error.response?.status === 401) {
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('tokenType');
      if (window.location.pathname !== '/login' && window.location.pathname !== '/criar-conta') {
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);

// Funções para gerenciar chaves de API
export const apiKeyService = {
  // Criar nova chave de API
  createApiKey: async (apiKeyData) => {
    try {
      const response = await api.post(API_CONFIG.ENDPOINTS.GENERATE_API_KEY, apiKeyData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Listar chaves de API da empresa
  listApiKeys: async () => {
    try {
      const response = await api.get(API_CONFIG.ENDPOINTS.API_KEYS);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Deletar chave de API
  deleteApiKey: async (apiKeyId) => {
    try {
      const response = await api.delete(`${API_CONFIG.ENDPOINTS.API_KEYS}/${apiKeyId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Validar chave de API
  validateApiKey: async (apiKey) => {
    try {
      const response = await api.post(API_CONFIG.ENDPOINTS.API_KEYS_VALIDATE, {}, {
        headers: {
          'Authorization': `Bearer ${apiKey}`
        }
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

// Funções para análise de imagens
export const analysisService = {
  // Analisar imagem por upload (usa token JWT da empresa - para endpoints que não são de análise)
  analyzeImage: async (formData) => {
    try {
      const response = await api.post(API_CONFIG.ENDPOINTS.ANALYZE, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Analisar imagem por upload com API Key (para endpoint /analysis/)
  analyzeImageWithApiKey: async (formData, apiKey) => {
    try {
      // Criar uma instância axios sem interceptors para evitar conflito de tokens
      const apiWithoutInterceptors = axios.create({
        baseURL: API_CONFIG.BASE_URL,
      });

      const response = await apiWithoutInterceptors.post(API_CONFIG.ENDPOINTS.TESTING_ANALYSIS, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${apiKey}`,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Analisar imagem por URL
  analyzeImageByUrl: async (imageUrl, apiKey) => {
    try {
      // Criar uma instância axios sem interceptors para evitar conflito de tokens
      const apiWithoutInterceptors = axios.create({
        baseURL: API_CONFIG.BASE_URL,
      });

      const response = await apiWithoutInterceptors.post(API_CONFIG.ENDPOINTS.ANALYZE_URL, 
        { image_url: imageUrl },
        {
          headers: {
            'Authorization': `Bearer ${apiKey}`,
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

// Funções para analytics
export const analyticsService = {
  getOverview: async (startDate = null, endDate = null) => {
    try {
      let url = API_CONFIG.ENDPOINTS.ANALYTICS_OVERVIEW;
      const params = new URLSearchParams();
      if (startDate) params.append('start_date', startDate);
      if (endDate) params.append('end_date', endDate);
      if (params.toString()) url += `?${params.toString()}`;

      // As rotas de analytics exigem API Key (não JWT). Usar instância sem interceptors
      const apiKey = localStorage.getItem('apiKey');
      if (!apiKey) {
        console.error('API Key não encontrada no localStorage. Faça login/geração de chave.');
        throw new Error('API Key ausente');
      }

      const apiWithoutInterceptors = axios.create({ baseURL: API_CONFIG.BASE_URL });

      const response = await apiWithoutInterceptors.get(url, {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  getDiseases: async (limit = 20) => {
    try {
      const apiKey = localStorage.getItem('apiKey');
      if (!apiKey) {
        console.error('API Key não encontrada no localStorage. Faça login/geração de chave.');
        throw new Error('API Key ausente');
      }

      const apiWithoutInterceptors = axios.create({ baseURL: API_CONFIG.BASE_URL });

      const response = await apiWithoutInterceptors.get(`${API_CONFIG.ENDPOINTS.ANALYTICS_DISEASES}?limit=${limit}`, {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  getUsers: async () => {
    try {
      const apiKey = localStorage.getItem('apiKey');
      if (!apiKey) {
        console.error('API Key não encontrada no localStorage. Faça login/geração de chave.');
        throw new Error('API Key ausente');
      }

      const apiWithoutInterceptors = axios.create({ baseURL: API_CONFIG.BASE_URL });

      const response = await apiWithoutInterceptors.get(API_CONFIG.ENDPOINTS.ANALYTICS_USERS, {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  getDiseaseAgeCorrelation: async () => {
    try {
      const apiKey = localStorage.getItem('apiKey');
      if (!apiKey) {
        console.error('API Key não encontrada no localStorage. Faça login/geração de chave.');
        throw new Error('API Key ausente');
      }

      const apiWithoutInterceptors = axios.create({ baseURL: API_CONFIG.BASE_URL });

      const response = await apiWithoutInterceptors.get(API_CONFIG.ENDPOINTS.ANALYTICS_DISEASE_AGE, {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default api; 