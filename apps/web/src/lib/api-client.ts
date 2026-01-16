import axios, { AxiosInstance, AxiosError } from 'axios';

// Community service runs on a different port
const COMMUNITY_API_URL = process.env.NEXT_PUBLIC_COMMUNITY_API_URL || 'http://localhost:4002';
const AUTH_API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001';

class ApiClient {
  private authClient: AxiosInstance;
  private communityClient: AxiosInstance;

  constructor() {
    // Auth service client
    this.authClient = axios.create({
      baseURL: AUTH_API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Community service client
    this.communityClient = axios.create({
      baseURL: COMMUNITY_API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Setup interceptors for both clients
    this.setupInterceptors(this.authClient);
    this.setupInterceptors(this.communityClient);
  }

  private setupInterceptors(client: AxiosInstance) {
    // Request interceptor to add auth token
    client.interceptors.request.use(
      (config) => {
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Handle token refresh or redirect to login
          this.clearToken();
          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  private getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('access_token');
  }

  private clearToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
    }
  }

  setToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('access_token', token);
    }
  }

  setRefreshToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('refresh_token', token);
    }
  }

  // Auth endpoints
  async register(data: {
    email: string;
    username: string;
    password: string;
    firstName: string;
    lastName: string;
  }) {
    const response = await this.authClient.post('/auth/register', data);
    if (response.data.access_token) {
      this.setToken(response.data.access_token);
      if (response.data.refresh_token) {
        this.setRefreshToken(response.data.refresh_token);
      }
    }
    return response.data;
  }

  async login(email: string, password: string) {
    const response = await this.authClient.post('/auth/login', { email, password });
    if (response.data.access_token) {
      this.setToken(response.data.access_token);
      if (response.data.refresh_token) {
        this.setRefreshToken(response.data.refresh_token);
      }
    }
    return response.data;
  }

  async logout() {
    this.clearToken();
  }

  async getProfile() {
    return this.authClient.get('/auth/profile').then((res) => res.data);
  }

  async verifyEmail(token: string) {
    return this.authClient.post('/auth/verify-email', { token }).then((res) => res.data);
  }

  async forgotPassword(email: string) {
    return this.authClient.post('/auth/forgot-password', { email }).then((res) => res.data);
  }

  async resetPassword(token: string, password: string) {
    return this.authClient.post('/auth/reset-password', { token, password }).then((res) => res.data);
  }

  async refreshToken() {
    const refreshToken = typeof window !== 'undefined' ? localStorage.getItem('refresh_token') : null;
    if (!refreshToken) throw new Error('No refresh token');
    
    const response = await this.authClient.post('/auth/refresh', { refreshToken });
    if (response.data.access_token) {
      this.setToken(response.data.access_token);
    }
    return response.data;
  }

  // Spaces endpoints
  async getSpaces() {
    return this.communityClient.get('/spaces').then((res) => res.data);
  }

  async getSpace(id: string) {
    return this.communityClient.get(`/spaces/${id}`).then((res) => res.data);
  }

  async getSpaceBySlug(slug: string) {
    return this.communityClient.get(`/spaces/slug/${slug}`).then((res) => res.data);
  }

  async createSpace(data: { name: string; slug?: string; description?: string }) {
    return this.communityClient.post('/spaces', data).then((res) => res.data);
  }

  async updateSpace(id: string, data: { name?: string; description?: string }) {
    return this.communityClient.put(`/spaces/${id}`, data).then((res) => res.data);
  }

  async deleteSpace(id: string) {
    return this.communityClient.delete(`/spaces/${id}`).then((res) => res.data);
  }

  // Posts endpoints
  async getPosts(spaceId?: string) {
    const params = spaceId ? { spaceId } : {};
    return this.communityClient.get('/posts', { params }).then((res) => res.data);
  }

  async getPost(id: string) {
    return this.communityClient.get(`/posts/${id}`).then((res) => res.data);
  }

  async createPost(data: { spaceId: string; title: string; content: string }) {
    return this.communityClient.post('/posts', data).then((res) => res.data);
  }

  async updatePost(id: string, data: { title?: string; content?: string }) {
    return this.communityClient.put(`/posts/${id}`, data).then((res) => res.data);
  }

  async deletePost(id: string) {
    return this.communityClient.delete(`/posts/${id}`).then((res) => res.data);
  }

  // Comments endpoints
  async getComments(postId: string) {
    return this.communityClient.get(`/comments/post/${postId}`).then((res) => res.data);
  }

  async createComment(data: { postId: string; content: string; parentId?: string }) {
    return this.communityClient.post('/comments', data).then((res) => res.data);
  }

  async updateComment(id: string, data: { content: string }) {
    return this.communityClient.put(`/comments/${id}`, data).then((res) => res.data);
  }

  async deleteComment(id: string) {
    return this.communityClient.delete(`/comments/${id}`).then((res) => res.data);
  }
}

export const apiClient = new ApiClient();
