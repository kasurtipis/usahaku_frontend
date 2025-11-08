import Link from 'next/link';
import { blogService } from '@/services/blogService';
import CommentForm from '@/components/CommentForm';
import CommentList from '@/components/CommentList';

interface BlogDetailPageProps {
  params: { id: string };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {

 // Pastikan kita menunggu Promise params
  const resolvedParams = await params;

  // Ambil ID-nya
  const id = Number(resolvedParams.id);
  if (isNaN(id)) {
    throw new Error(`Invalid blog ID: ${resolvedParams.id}`);
  }

  // Ambil data blog
  const blog = await blogService.getBlogById(id);

  return (
    <div className="container mx-auto px-4 py-8">
      <article className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-600 mb-4">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          {' / '}
          <Link href="/blogs" className="hover:text-blue-600">Blogs</Link>
          {' / '}
          <span>{blog.title}</span>
        </nav>

        {/* Blog Header */}
        <header className="mb-8">
          {blog.category && (
            <Link
              href={`/blogs/category/${blog.blog_category_id}`}
              className="inline-block text-blue-600 hover:underline mb-2"
            >
              {blog.category.title}
            </Link>
          )}
          
          <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
          
          <div className="flex items-center gap-4 text-gray-600">
            <Link
              href={`/blogs/author/${blog.author}`}
              className="hover:text-blue-600"
            >
              By {blog.author}
            </Link>
            <span>•</span>
            <time>{new Date(blog.created_at).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}</time>
            <span>•</span>
            <span>{blog.visitor} views</span>
          </div>
          
          {blog.tag && (
            <div className="flex flex-wrap gap-2 mt-4">
              {blog.tag.split(',').map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                >
                  {tag.trim()}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Featured Image */}
        {blog.image && (
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-96 object-cover rounded-lg mb-8"
          />
        )}

        {/* Blog Content */}
        <div className="prose max-w-none mb-12">
          <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
            {blog.content}
          </div>
        </div>

        {/* Comments Section */}
        <section className="mt-12">
          <h2 className="text-3xl font-bold mb-6">
            Comments ({blog.comments?.length || 0})
          </h2>
          
          <div className="mb-8">
            <CommentForm blogId={blog.id} />
          </div>
          
          {blog.comments && blog.comments.length > 0 && (
            <CommentList comments={blog.comments} />
          )}
        </section>
      </article>
    </div>
  );
}