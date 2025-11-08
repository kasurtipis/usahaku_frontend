import Link from 'next/link';
import { BlogCategory } from '@/lib/types';

interface CategoryCardProps {
  category: BlogCategory;
  blogCount?: number;
}

export default function CategoryCard({ category, blogCount }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category.id}`}
      className="block bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
    >
      <h3 className="text-xl font-bold mb-2">{category.title}</h3>
      <p className="text-gray-600">Slug: {category.slug}</p>
      {blogCount !== undefined && (
        <p className="text-sm text-gray-500 mt-2">
          {blogCount} {blogCount === 1 ? 'post' : 'posts'}
        </p>
      )}
    </Link>
  );
}