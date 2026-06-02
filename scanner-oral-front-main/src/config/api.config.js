const API_CONFIG = {
  //BASE_URL: 'http://localhost:8000',
  BASE_URL: 'http://38.242.202.155:8000',
  ENDPOINTS: {
    LOGIN: '/platform/auth/login',
    REGISTER: '/platform/auth/register',
    FORGOT_PASSWORD: '/platform/auth/forgot-password',
    RESET_PASSWORD: '/platform/auth/reset-password',
    ANALYZE: '/analysis/',
    ANALYZE_URL: '/analysis/url',
    GENERATE_API_KEY: '/platform/generate-apikey',
    TESTING_ANALYSIS: '/platform/testing_analysis',
    API_KEYS: '/platform/apikeys',
    API_KEYS_DELETE: '/platform/apikeys',
    API_KEYS_VALIDATE: '/platform/apikeys/validate',
    ANALYTICS_OVERVIEW: '/platform/analytics/overview',
    ANALYTICS_DISEASES: '/platform/analytics/diseases',
    ANALYTICS_USERS: '/platform/analytics/users',
    ANALYTICS_DISEASE_AGE: '/platform/analytics/disease-age-correlation',
    
  }
};

export default API_CONFIG; 