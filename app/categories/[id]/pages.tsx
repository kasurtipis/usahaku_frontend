import Link from 'next/link';
import { categoryService } from '@/services/categoryService';
import BlogCard from '@/components/BlogCard';

interface CategoryDetailPageProps {
  params: { id: string };
}

export default async function CategoryDetailPage({ params }: CategoryDetailPageProps) {
  const category = await categoryService.getCategoryById(Number(params.id));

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

      {/* Category Info */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h1 className="text-4xl font-bold mb-4">{category.title}</h1>
        <div className="text-gray-600">
          <p><strong>Slug:</strong> {category.slug}</p>
          <p><strong>Username:</strong> {category.username}</p>
          <p><strong>Subdomain:</strong> {category.subdomain}</p>
          <p className="mt-2">
            <strong>Created:</strong>{' '}
            {new Date(category.created_at).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
      </div>

      {/* Blogs in this category */}
      <section>
        <h2 className="text-2xl font-bold mb-6">
          Posts in this category ({category.blogs?.length || 0})
        </h2>

        {category.blogs && category.blogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            No posts in this category yet.
          </div>
        )}
      </section>
    </div>
  );
}