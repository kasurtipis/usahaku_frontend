// Base Types
export interface PaginationLinks {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
}

export interface PaginationMeta {
  current_page: number;
  from: number;
  last_page: number;
  path: string;
  per_page: number;
  to: number;
  total: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  links: PaginationLinks;
  meta: PaginationMeta;
}

// Blog Category Types
export interface BlogCategory {
  id: number;
  username: string;
  subdomain: string;
  title: string;
  slug: string;
  created_at: string;
  updated_at: string;
}

export interface BlogCategoryWithBlogs extends BlogCategory {
  blogs: Blog[];
}

export interface CreateBlogCategoryDto {
  username: string;
  subdomain: string;
  title: string;
  slug: string;
}

export interface UpdateBlogCategoryDto {
  username?: string;
  subdomain?: string;
  title?: string;
  slug?: string;
}

// Blog Types
export interface Blog {
  id: number;
  slug: string;
  subdomain: string;
  username: string;
  title: string;
  blog_category_id: number;
  author: string;
  content: string;
  meta_title: string;
  meta_description: string;
  visitor: number;
  tag: string;
  image?: string | null;
  category?: BlogCategory;
  created_at: string;
  updated_at: string;
}

export interface BlogWithRelations extends Blog {
  category: BlogCategory;
  comments: BlogComment[];
}

export interface CreateBlogDto {
  slug: string;
  subdomain: string;
  username: string;
  title: string;
  blog_category_id: number;
  author: string;
  content: string;
  meta_title?: string;
  meta_description?: string;
  visitor?: number;
  tag?: string;
}

export interface UpdateBlogDto {
  title?: string;
  content?: string;
  blog_category_id?: number;
  author?: string;
  meta_title?: string;
  meta_description?: string;
  tag?: string;
}

// Blog Comment Types
export interface BlogComment {
  id: number;
  blog_id: number;
  username: string;
  subdomain: string;
  title: string;
  slug: string;
  phone?: string | null;
  email: string;
  content: string;
  reply: number | null;
  blog?: Blog;
  created_at: string;
  updated_at: string;
}

export interface BlogCommentWithRelations extends BlogComment {
  blog: Blog;
  parent?: BlogComment;
  replies: BlogComment[];
}

export interface CreateBlogCommentDto {
  blog_id: number;
  username: string;
  subdomain: string;
  title?: string;
  email?: string;
  content: string;
  reply?: number | null;
}

export interface UpdateBlogCommentDto {
  title?: string;
  content?: string;
}

// API Response Types
export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

// Query Parameters
export interface PaginationParams {
  page?: number;
  per_page?: number;
}