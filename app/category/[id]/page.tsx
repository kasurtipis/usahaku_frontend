import Link from 'next/link';
import { blogService } from '@/services/blogService';
import { categoryService } from '@/services/categoryService';
import BlogCard from '@/components/BlogCard';
import Pagination from '@/components/Pagination';

interface CategoryBlogsPageProps {
  params: { id: string };
  searchParams: { page?: string };
}

export default async function CategoryBlogsPage({
  params,
  searchParams,
}: CategoryBlogsPageProps) {
  const categoryId = Number(params.id);
  const page = Number(searchParams.page) || 1;

  const [category, blogsData] = await Promise.all([
    categoryService.getCategoryById(categoryId),
    blogService.getBlogsByCategory(categoryId, { page, per_page: 12 }),
  ]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-600 mb-4">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        {' / '}
        <Link href="/categories" className="hover:text-blue-600">Categories</Link>
        {' / '}
        <span>{category.title}</span>
      </nav>

      {/* Category Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">{category.title}</h1>
        <p className="text-gray-600">
          {blogsData.meta.total} {blogsData.meta.total === 1 ? 'post' : 'posts'} in this category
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
            basePath={`/blogs/category/${categoryId}`}
          />
        </>
      ) : (
        <div className="text-center py-12 text-gray-500">
          No posts found in this category yet.
        </div>
      )}
    </div>
  );
}