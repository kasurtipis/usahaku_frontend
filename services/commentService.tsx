import { apiClient } from '@/lib/api';
import {
  BlogComment,
  BlogCommentWithRelations,
  CreateBlogCommentDto,
  UpdateBlogCommentDto,
  PaginatedResponse,
  PaginationParams,
} from '@/lib/types';

export const commentService = {
  // Get all comments with pagination
  async getComments(params?: PaginationParams): Promise<PaginatedResponse<BlogComment>> {
    return apiClient.get<PaginatedResponse<BlogComment>>('/blog-comments', params);
  },

  // Get a specific comment by ID
  async getCommentById(id: number): Promise<BlogCommentWithRelations> {
    return apiClient.get<BlogCommentWithRelations>(`/blog-comments/${id}`);
  },

  // Create a new comment (no authentication required)
  async createComment(data: CreateBlogCommentDto): Promise<BlogComment> {
    return apiClient.post<BlogComment>('/blog-comments', data, false);
  },

  // Update a comment (requires authentication)
  async updateComment(id: number, data: UpdateBlogCommentDto): Promise<BlogComment> {
    return apiClient.put<BlogComment>(`/blog-comments/${id}`, data, true);
  },

  // Delete a comment (requires authentication)
  async deleteComment(id: number): Promise<void> {
    return apiClient.delete<void>(`/blog-comments/${id}`, true);
  },
};