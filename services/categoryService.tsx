import { apiClient } from '@/lib/api';
import {
  BlogCategory,
  BlogCategoryWithBlogs,
  CreateBlogCategoryDto,
  UpdateBlogCategoryDto,
  PaginatedResponse,
  PaginationParams,
} from '@/lib/types';

export const categoryService = {
  // Get all categories with pagination
  async getCategories(params?: PaginationParams): Promise<PaginatedResponse<BlogCategory>> {
    return apiClient.get<PaginatedResponse<BlogCategory>>('/blog-categories', params);
  },

  // Get a specific category by ID
  async getCategoryById(id: number): Promise<BlogCategoryWithBlogs> {
    return apiClient.get<BlogCategoryWithBlogs>(`/blog-categories/${id}`);
  },

  // Create a new category (requires authentication)
  async createCategory(data: CreateBlogCategoryDto): Promise<BlogCategory> {
    return apiClient.post<BlogCategory>('/blog-categories', data, true);
  },

  // Update a category (requires authentication)
  async updateCategory(id: number, data: UpdateBlogCategoryDto): Promise<BlogCategory> {
    return apiClient.put<BlogCategory>(`/blog-categories/${id}`, data, true);
  },

  // Delete a category (requires authentication)
  async deleteCategory(id: number): Promise<void> {
    return apiClient.delete<void>(`/blog-categories/${id}`, true);
  },
};