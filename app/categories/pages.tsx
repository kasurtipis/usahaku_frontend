import { categoryService } from '@/services/categoryService';
import CategoryCard from '@/components/CategoryCard';
import Pagination from '@/components/Pagination';

interface CategoriesPageProps {
  searchParams: { page?: string };
}

export default async function CategoriesPage({ searchParams }: CategoriesPageProps) {
  const page = Number(searchParams.page) || 1;
  const categoriesData = await categoryService.getCategories({ page, per_page: 12 });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">All Categories</h1>

      <div className="mb-4 text-gray-600">
        Showing {categoriesData.meta.from} - {categoriesData.meta.to} of{' '}
        {categoriesData.meta.total} categories
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categoriesData.data.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>

      <Pagination meta={categoriesData.meta} basePath="/categories" />
    </div>
  );
}