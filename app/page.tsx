import Link from 'next/link';
import { blogService } from '@/services/blogService';
import { categoryService } from '@/services/categoryService';
import BlogCard from '@/components/BlogCard';
import CategoryCard from '@/components/CategoryCard';

export default async function HomePage() {
  const [blogsData, categoriesData] = await Promise.all([
    blogService.getBlogs({ per_page: 6 }),
    categoryService.getCategories({ per_page: 4 }),
  ]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center mb-12 py-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg">
        <h1 className="text-5xl font-bold mb-4">Welcome to UsahaKu Blog</h1>
        <p className="text-xl mb-6">
          Discover amazing stories and insights from our community
        </p>
        <Link
          href="/blogs"
          className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Explore Blogs
        </Link>
      </section>

      {/* Featured Categories */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Popular Categories</h2>
          <Link href="/categories" className="text-blue-600 hover:underline">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoriesData.data.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Latest Blogs */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Latest Posts</h2>
          <Link href="/blogs" className="text-blue-600 hover:underline">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogsData.data.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </section>
    </div>
  );
}