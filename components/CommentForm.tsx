'use client';

import { useState } from 'react';
import { commentService } from '@/services/commentService';
import { CreateBlogCommentDto } from '@/lib/types';

interface CommentFormProps {
  blogId: number;
  onCommentAdded?: () => void;
  replyTo?: number | null;
}

export default function CommentForm({ blogId, onCommentAdded, replyTo }: CommentFormProps) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    title: '',
    content: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const commentData: CreateBlogCommentDto = {
        blog_id: blogId,
        username: formData.username,
        subdomain: 'main',
        email: formData.email,
        title: formData.title,
        content: formData.content,
        reply: replyTo || null,
      };

      await commentService.createComment(commentData);
      
      setSuccess(true);
      setFormData({
        username: '',
        email: '',
        title: '',
        content: '',
      });

      if (onCommentAdded) {
        onCommentAdded();
      }
    } catch (err: any) {
      setError(err.message || 'Failed to post comment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow">
      <h3 className="text-xl font-bold">
        {replyTo ? 'Reply to Comment' : 'Leave a Comment'}
      </h3>

      {error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="p-4 bg-green-50 text-green-600 rounded-lg">
          Comment posted successfully!
        </div>
      )}

      <div>
        <label htmlFor="username" className="block text-sm font-medium mb-2">
          Username *
        </label>
        <input
          type="text"
          id="username"
          required
          value={formData.username}
          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-2">
          Email *
        </label>
        <input
          type="email"
          id="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="title" className="block text-sm font-medium mb-2">
          Title
        </label>
        <input
          type="text"
          id="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="content" className="block text-sm font-medium mb-2">
          Comment *
        </label>
        <textarea
          id="content"
          required
          rows={4}
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? 'Posting...' : 'Post Comment'}
      </button>
    </form>
  );
}