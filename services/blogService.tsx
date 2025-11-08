import { apiClient } from '@/lib/api';
import {
  Blog,
  BlogWithRelations,
  CreateBlogDto,
  UpdateBlogDto,
  PaginatedResponse,
  PaginationParams,
} from '@/lib/types';

export const blogService = {
  // Get all blogs with pagination
  async getBlogs(params?: PaginationParams): Promise<PaginatedResponse<Blog>> {
    return apiClient.get<PaginatedResponse<Blog>>('/blogs', params);
  },

  // Get a specific blog by ID
  async getBlogById(id: number): Promise<BlogWithRelations> {
    return apiClient.get<BlogWithRelations>(`/blogs/${id}`);
  },

  // Get blogs by category
  async getBlogsByCategory(categoryId: number, params?: PaginationParams): Promise<PaginatedResponse<Blog>> {
    return apiClient.get<PaginatedResponse<Blog>>(`/blogs/category/${categoryId}`, params);
  },

  // Get blogs by author
  async getBlogsByAuthor(author: string, params?: PaginationParams): Promise<PaginatedResponse<Blog>> {
    return apiClient.get<PaginatedResponse<Blog>>(`/blogs/author/${author}`, params);
  },

  // Create a new blog (requires authentication)
  async createBlog(data: CreateBlogDto): Promise<Blog> {
    return apiClient.post<Blog>('/blogs', data, true);
  },

  // Update a blog (requires authentication)
  async updateBlog(id: number, data: UpdateBlogDto): Promise<Blog> {
    return apiClient.put<Blog>(`/blogs/${id}`, data, true);
  },

  // Delete a blog (requires authentication)
  async deleteBlog(id: number): Promise<void> {
    return apiClient.delete<void>(`/blogs/${id}`, true);
  },
};  