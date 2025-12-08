import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

// Auth API
export const authAPI = {
    signup: (data: { email: string; nickname: string; password: string; team_id: number }) =>
        api.post('/api/auth/signup', data),
    login: (data: { email: string; password: string }) =>
        api.post('/api/auth/login', data),
    me: () => api.get('/api/auth/me'),
};

// Teams API
export const teamsAPI = {
    getAll: () => api.get('/api/teams'),
    getById: (id: number) => api.get(`/api/teams/${id}`),
};

// Matches API
export const matchesAPI = {
    getAll: (params?: { team_id?: number; start_date?: string; end_date?: string }) =>
        api.get('/api/matches', { params }),
    getById: (id: number) => api.get(`/api/matches/${id}`),
};

// Reviews API
export const reviewsAPI = {
    getByMatch: (matchId: number) => api.get(`/api/reviews?match_id=${matchId}`),
    getByUser: (userId: number) => api.get(`/api/reviews?user_id=${userId}`),
    create: (data: { match_id: number; rating: number; comment: string; viewing_location: string; with_who?: string }) =>
        api.post('/api/reviews', data),
    delete: (id: number) => api.delete(`/api/reviews/${id}`),
};

export default api;
