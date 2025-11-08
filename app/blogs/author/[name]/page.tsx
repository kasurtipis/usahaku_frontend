import Link from 'next/link';
import { blogService } from '@/services/blogService';
import BlogCard from '@/components/BlogCard';
import Pagination from '@/components/Pagination';

interface AuthorBlogsPageProps {
  params: { name: string };
  searchParams: { page?: string };
}

export default async function AuthorBlogsPage({
  params,
  searchParams,
}: AuthorBlogsPageProps) {
  const authorName = decodeURIComponent(params.name);
  const page = Number(searchParams.page) || 1;

  const blogsData = await blogService.getBlogsByAuthor(authorName, {
    page,
    per_page: 12,
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-600 mb-4">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        {' / '}
        <Link href="/blogs" className="hover:text-blue-600">Blogs</Link>
        {' / '}
        <span>Author: {authorName}</span>
      </nav>

      {/* Author Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Posts by {authorName}</h1>
        <p className="text-gray-600">
          {blogsData.meta.total} {blogsData.meta.total === 1 ? 'post' : 'posts'} by this author
        </p>
      </div>

      {/* Blogs Grid */}
      {blogsData.data.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogsData.data.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>

          <Pagination
            meta={blogsData.meta}
            basePath={`/blogs/author/${encodeURIComponent(authorName)}`}
          />
        </>
      ) : (
        <div className="text-center py-12 text-gray-500">
          No posts found by this author yet.
        </div>
      )}
    </div>
  );
}