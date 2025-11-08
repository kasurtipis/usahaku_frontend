import { blogService } from '@/services/blogService';
import BlogCard from '@/components/BlogCard';
import Pagination from '@/components/Pagination';

interface BlogsPageProps {
  searchParams: { page?: string };
}

export default async function BlogsPage({ searchParams }: BlogsPageProps) {
  const page = Number(searchParams.page) || 1;
  const blogsData = await blogService.getBlogs({ page, per_page: 12 });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">All Blogs</h1>

      <div className="mb-4 text-gray-600">
        Showing {blogsData.meta.from} - {blogsData.meta.to} of {blogsData.meta.total} posts
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogsData.data.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>

      <Pagination meta={blogsData.meta} basePath="/blogs" />
    </div>
  );
}