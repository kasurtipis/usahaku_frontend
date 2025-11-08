import Link from 'next/link';
import { Blog } from '@/lib/types';

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({ blog }: BlogCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {blog.image && (
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          {blog.category && (
            <Link
              href={`/blogs/category/${blog.blog_category_id}`}
              className="text-sm text-blue-600 hover:underline"
            >
              {blog.category.title}
            </Link>
          )}
          <span className="text-sm text-gray-500">•</span>
          <span className="text-sm text-gray-500">{blog.visitor} views</span>
        </div>
        
        <Link href={`/blogs/${blog.id}`}>
          <h3 className="text-xl font-bold mb-2 hover:text-blue-600 transition-colors">
            {blog.title}
          </h3>
        </Link>
        
        <p className="text-gray-600 mb-4 line-clamp-3">
          {blog.meta_description || blog.content.substring(0, 150)}...
        </p>
        
        <div className="flex items-center justify-between">
          <Link
            href={`/blogs/author/${blog.author}`}
            className="text-sm text-gray-700 hover:text-blue-600"
          >
            By {blog.author}
          </Link>
          <span className="text-sm text-gray-500">
            {new Date(blog.created_at).toLocaleDateString()}
          </span>
        </div>
        
        {blog.tag && (
          <div className="mt-4 flex flex-wrap gap-2">
            {blog.tag.split(',').map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
              >
                {tag.trim()}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}